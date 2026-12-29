// Match the actual game settings, even after a preset or settings import.
const modeIcon = document.getElementById('modeIcon')
const normalBomb = modeIcon.href
const randomBomb = modeIcon.dataset.random
const bombImages = document.querySelectorAll('.modeBomb, #drop img')
function syncBomb(enabled) {
  const icon = enabled ? randomBomb : normalBomb
  if (modeIcon.href !== icon) modeIcon.href = icon
  for (const image of bombImages) {
    if (image.src !== icon) image.src = icon
  }
  $('apply').style.setProperty('--mode-bomb', 'url("' + icon + '")')
}

function studioSync(){
 syncBomb($('on').checked)
 document.querySelector('.runSeed').hidden = !$('on').checked
 $('nick').textContent=$('player').value.trim()||'Shirobon'
 $('snum').textContent=$('on').checked?$('seed').value||'Shirobon':'—'
 $('language').textContent=$('lang').value==='PT'?'PT-BR':'English'
 updateSavePanel(options())
 $('enable').checked=$('on').checked
 $('onstate').textContent=$('on').checked?'Ligado':'Desligado'
}
$('enable').onchange=()=>{$('on').checked=$('enable').checked;refresh()}
new MutationObserver(studioSync).observe($('mods'),{childList:true})
$('file').addEventListener('change',()=>{$('filename').textContent=$('file').files[0]?.name||'Escolher ROM'})
$('lang').addEventListener('change',studioSync)
initSavePanel()
studioSync()
initLanguage()

$('siteLang').addEventListener('change', () => updateSavePanel(options()))
