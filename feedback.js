// Loaded before initLanguage so the existing translator sees all form labels.
;(()=>{
 pages.push('feedback')
 Object.assign(en,{
 'Ver problemas e sugestões no GitHub ↗':'Browse issues and suggestions on GitHub ↗',
 'Tipo de relato':'Category','Erro':'Bug','Softlock (sem saída)':'Softlock (stuck)','Sugestão':'Suggestion','Tradução':'Translation',
 'Área':'Area','Site':'Website','Título':'Title',
 'Emulador e versão ou console (opcional)':'Emulator and version or console (optional)',
 'Como reproduzir (opcional)':'Steps to reproduce (optional)',
 'Incluir a configuração atual do Studio':'Include current Studio settings',
 'Confira se as opções correspondem à ROM que você jogou. A seed e o código podem ficar públicos. A ROM, o save, o nome do jogador e as fotos ficam de fora.':'Check that these settings match the ROM you played. The seed and code may become public. Your ROM, save, player name and photos are excluded.',
 'Prévia do relato':'Report preview',
 'O GitHub exige uma conta. Ao abrir o rascunho, o texto será enviado ao GitHub pela URL. Revise antes de publicar. Evite dados pessoais e não anexe ROMs.':'A GitHub account is required. Opening a draft sends the text to GitHub in the URL. Review it before posting. Leave out personal information and never attach ROMs.',
 'O texto é longo demais para o link. Copie a prévia e cole na descrição da nova issue.':'This text is too long for the link. Copy the preview and paste it into the issue description.',
 'Abrir rascunho no GitHub ↗':'Open GitHub draft ↗','Copiar relato':'Copy report'
 })
 const prompts={
 Bug:['O que aconteceu e o que você esperava?','What happened and what did you expect?'],
 Softlock:['Onde você ficou preso? Quais itens e habilidades tinha?','Where did you get stuck? Which items and abilities did you have?'],
 Suggestion:['O que você mudaria e por quê?','What would you change and why?'],
 Translation:['Onde aparece o texto? Inclua a frase e sua sugestão.','Where does the text appear? Include the line and your suggested change.']
 }
 const form=$('feedbackForm'),preview=$('fbPreview'),status=$('fbStatus')
 const t=(a,b)=>englishUI?b:a
 const base='https://github.com/guiroshix/bomberman-tournament-redux/issues/new'
 function render(){
  const type=$('fbType').value,area=$('fbArea').value
  const steps=type==='Bug'||type==='Softlock'
  $('fbStepsLabel').hidden=!steps
  $('fbDeviceLabel').hidden=!steps||area==='Website'
  $('fbPrompt').textContent=prompts[type][+englishUI]
  status.textContent=''
  const title='['+type+'] ['+area+'] '+$('fbTitle').value.trim()
  const details=$('fbDetails').value.trim()
  $('fbDetails').setCustomValidity(details?'':t('Descreva o relato.','Please add a description.'))
  const lines=[details]
  if(steps&&$('fbSteps').value.trim())lines.push('### '+t('Como reproduzir','Steps to reproduce'),$('fbSteps').value.trim())
  if(!$('fbDeviceLabel').hidden&&$('fbDevice').value.trim())lines.push('### '+t('Emulador ou console','Emulator or console'),$('fbDevice').value.trim())
  lines.push('Redux Studio '+document.querySelector('.top .ver').textContent)
  if($('fbConfig').checked){
   const o=options(),data=cfg()
   const mods=Array.from($('mods').querySelectorAll('span'),el=>el.textContent)
   const code='BT09-'+btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(data))))
   lines.push('### '+t('Configuração atual','Current setup'),mods.join(' · '),t('Idioma do jogo','Game language')+' — '+data[1])
   if(o.on)lines.push('Seed — '+o.seed)
   lines.push('~~~text\n'+code+'\n~~~')
  }
  const body=lines.join('\n\n').trim()
  preview.value=title+'\n\n'+body
  const url=base+'?'+new URLSearchParams({title,body})
  const long=url.length>7500
  $('fbLong').hidden=!long
  return long?base+'?'+new URLSearchParams({title}):url
 }
 form.oninput=render
 $('feedbackTab').addEventListener('click',render)
 $('siteLang').addEventListener('change',()=>queueMicrotask(render))
 form.onsubmit=e=>{
  e.preventDefault()
  const url=render()
  if(form.reportValidity())window.open(url,'_blank','noopener,noreferrer')
 }
 $('fbCopy').onclick=async()=>{
  render()
  try{
   await navigator.clipboard.writeText(preview.value)
   status.textContent=t('Relato copiado.','Report copied.')
  }catch{
   preview.focus();preview.select()
   status.textContent=t('Texto selecionado. Use Copiar no seu dispositivo.','Text selected. Use Copy on your device.')
  }
 }
})()
