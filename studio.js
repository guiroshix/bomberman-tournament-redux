function studioSync(){
 $('nick').textContent=$('player').value.trim()||'Shirobon'
 $('snum').textContent=$('on').checked?$('seed').value||'Shirobon':'—'
 $('language').textContent=$('lang').value==='PT'?'PT-BR':'English'
 $('num').textContent=options().inventory.length
 $('enable').checked=$('on').checked
 $('onstate').textContent=$('on').checked?'Ligado':'Desligado'
}
$('enable').onchange=()=>{$('on').checked=$('enable').checked;refresh()}
new MutationObserver(studioSync).observe($('mods'),{childList:true})
$('file').addEventListener('change',()=>{$('filename').textContent=$('file').files[0]?.name||'Escolher ROM'})
$('lang').addEventListener('change',studioSync)
studioSync()
initLanguage()
