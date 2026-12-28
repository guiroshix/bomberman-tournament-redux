function editor(){
 const poses=["........................", "........................", "..........111...........", ".........1efe1..........", "........1111111.........", ".......134444431........", "......13444444431.......", "......14444444441.......", "......13444444431.......", "......13515551531.......", "......14616661641.......", "......14616661641.......", "......14516661541.......", ".......132555231........", "......1d1344431d1.......", ".....1dc1111111cd1......", "....18711abbba11781.....", "....1871a11911a1781.....", ".....1111aabaa1111......", "......17711111771.......", ".....1788771778871......", ".....1778711178771......", "......11111111111.......", ".........11111..........", "........................"]
 const inputs=['Capacete','Roupa','Mangas','Luvas e botas','Antena','Fivela'].map((title,i)=>{
  let row=document.createElement('label')
  row.innerHTML='<input type="color" id="dye'+i+'">'+title+'<code></code>'
  $('swatches').append(row)
  row.firstChild.oninput=()=>{custom=colors();refresh()}
  return row.firstChild
 })
 const colors=()=>inputs.map(el=>el.value)
 function show(name){
  const pal=outfit(name===bombers[0].name?null:colors())
  inputs.forEach(el=>el.parentNode.lastChild.textContent=el.value.toUpperCase())
  const c=$('avatar').getContext('2d')
  c.clearRect(0,0,24,26)
  poses.forEach((row,y)=>[...row].forEach((v,x)=>{
   if(v==='.')return
   const word=pal[parseInt(v,16)]
   c.fillStyle='rgb('+[0,5,10].map(s=>Math.round((word>>s&31)*255/31)).join(',')+')'
   c.fillRect(x,y+1,1,1)
  }))
  $('lookName').textContent=name
  const mascot=$('mascot').getContext('2d')
  mascot.clearRect(0,0,24,26);mascot.drawImage($('avatar'),0,0)
 }
 let custom=bombers[0].colors.slice(),nonce=0
 const mode=$('suitMode'),bomb=$('bombDye')
 globalThis.dyeState=()=>[mode.value,bomb.value,$('bombHex').value,nonce]
 globalThis.loadSuit=(values,shiro,state)=>{
  if(values)custom=values.slice(0,6)
  const idx=bombers.findIndex(b=>values&&b.colors.every((c,i)=>c===values[i]))
  const fallback=values?(shiro?'0':idx>0?String(idx):'custom'):'auto'
  ;[mode.value,bomb.value,$('bombHex').value,nonce]=state||[fallback,'original','#1db58b',0]
 }
 globalThis.previewDye=()=>{
  const seed=$('seed').value.trim()||'Shirobon',m=mode.value
  const legacy=$('on').checked?+$('color').value:0
  const idx=m==='random'?stream(seed,'suit-'+nonce)(4):m==='auto'?(legacy===1?stream(seed,'color')(4):({8:1,9:2,10:3}[legacy]||0)):+m
  const values=m==='custom'?custom:bombers[idx].colors
  inputs.forEach((e,i)=>{if(e.value!==values[i])e.value=values[i]})
  show(m==='custom'?'Personalizado':bombers[idx].name)
  $('swatches').hidden=m!=='custom'
  $('bombPicker').hidden=bomb.value!=='custom'
  const tone=bombTone(bomb.value,$('bombHex').value,seed,nonce)
  const orb=$('orb'),ctx=orb.getContext('2d')
  orb.dataset.tone=tone||'original'
  const paint=[0,0,0x2108,0x39ce,0x5294,0x6b5a,0x1ca2,0x2904,0x3967,0x522d,0,0,0x085f,0,0,0x7fff]
  if(tone)paint.splice(6,4,...shellPalette(tone))
  const sprite=['             111','        111 1fc1','     1111771531','   11661891431','  16777719f1111',' 16788877198861',' 17889887611111','16789f98776611','16788988766111','16778887776611','11677777766111',' 166676766111',' 116666661611','  1116161111','   11111111','     1111']
  sprite.forEach((row,y)=>[...row].forEach((ch,x)=>{
   if(ch===' ')return
   ctx.fillStyle='rgb('+[0,5,10].map(n=>Math.round((paint[parseInt(ch,16)]>>n&31)*255/31)).join(',')+')'
   ctx.fillRect(x,y,1,1)
  }))
  $('dyeNote').textContent=(m==='random'||bomb.value==='random'?'Sorteio da seed '+seed+' • ':'')+'Bomba '+(tone||'original')
 }
// Independent custom rolls leave the seed and legacy paired roll unchanged.
function hueColor(h,s,l){
 const a=s*Math.min(l,1-l)
 return '#'+[0,8,4].map(n=>{
  const k=(n+h/30)%12
  return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')
 }).join('')
}
const hue=()=>crypto.getRandomValues(new Uint32Array(1))[0]%360
$('rollPlayer').onclick=()=>{
 let h=hue()
 if(hueColor(h,.85,.78)===inputs[0].value)h+=60
 const accent=(h+145+hue()%70)%360
 custom=[hueColor(h,.85,.78),hueColor(h+32,.78,.42),'#e6b57b',hueColor(accent,.88,.56),hueColor(accent,.92,.63),'#ffdc42']
 mode.value='custom'
 refresh()
}
$('rollBomb').onclick=()=>{
 const h=hue(),v=hueColor(h,.86,.53)
 $('bombHex').value=v===$('orb').dataset.tone?hueColor(h+60,.86,.53):v
 bomb.value='custom'
 refresh()
}
 mode.onchange=()=>{if(mode.value==='custom')custom=colors();refresh()}
 bomb.onchange=$('bombHex').oninput=refresh
 $('shuffleLooks').onclick=()=>{
  const before=$('lookName').textContent+$('orb').dataset.tone
  mode.value=bomb.value='random'
  for(let i=0;i<12;i++){
   nonce=(nonce+1)>>>0;previewDye()
   if(before!==$('lookName').textContent+$('orb').dataset.tone)break
  }
  refresh()
 }
 $('finish').onclick=$('back').onclick
 refresh()
 const head=document.createElement('canvas');head.width=head.height=48;head.getContext('2d').drawImage($('avatar'),0,0,24,15,12,16,24,15);document.body.style.setProperty('--heads','url('+head.toDataURL()+')')
}
editor()
