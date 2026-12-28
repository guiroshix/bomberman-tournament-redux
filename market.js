// As animações da loja usam índices de desenho distintos por produto.
function market(b,link,w,prices,icons,art,rewards,hideItems,hidePrices){
 if(icons||hideItems){
  const table=[0x111128,0x1114a8,0x1114b8,0x1114c8,0x1114d8,0x111148,0x111138,0x1114f8]
  table.forEach((a,i)=>{
   const id=rewards?.[i]
   const icon=hideItems?art.mystery:!id?art.icons[i]:id>=500?art.karabon[id-500]:id>=400?art.bomb[id-401]:art.key[id]
   check(icon?.length===196)
   let dest=0x7fc000+i*256
   b.set(icon,dest);link(a,dest);link(a+8,dest+164)
   w(a+4,8)
  })
 }
 if(!prices)return
 const frames=0x7fca00,poses=0x7fca40,tiles=0x7fc800
 b.set(art.digits,tiles);link(0x111158,tiles)
 link(0x110b38,frames);link(0x110b3c,poses)
 const map=[0,1,2,3,6,4,7,8,9,10]
 ;[0x46370,0x463bc,0x46408,0x46454,0x464a0,0x46708,0x46654,0x464e0].forEach((a,i)=>{
  b[a]=i
  let f=0x7fcb00+i*8,p=0x7fcc00+i*40
  link(frames+4*i,f);link(poses+4*i,p)
  w(f,i);w(f+2,1);w(f+4,65535)
  let digits=String(prices[i].price).split('').map(x=>map[Number(x)])
  if(hidePrices)digits=[11,11,11];else digits.push(5);w(p,digits.length)
  digits.forEach((tile,j)=>{
   let q=p+2+8*j
   w(q,251);w(q+2,((j*8-4*digits.length)&511));w(q+4,tile);w(q+6,65535)
  })
 })
}
