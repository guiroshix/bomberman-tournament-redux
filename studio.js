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

// Secondary destinations open in an Android-style bottom sheet on compact screens.
const sheet = $('sheet')
$('more').onclick = () => sheet.showModal()
sheet.addEventListener('click', event => {
  const item = event.target.closest('button[data-page]')
  if (item) {
    sheet.close()
    tabs[Number(item.dataset.page)].click()
  } else if (event.target === sheet && event.clientY < sheet.getBoundingClientRect().top) {
    sheet.close()
  }
})
const compact = matchMedia('(max-width: 760px)')
compact.addEventListener('change', () => { if (!compact.matches) sheet.close() })
function updateDock() {
  $('more').classList.toggle('active', tabs.slice(4).some(tab => tab.classList.contains('active')))
  for (const button of sheet.querySelectorAll('[data-page]')) {
    button.classList.toggle('active', tabs[button.dataset.page].classList.contains('active'))
  }
}
const tabWatcher = new MutationObserver(updateDock)
tabs.forEach(tab => tabWatcher.observe(tab, {attributes:true, attributeFilter:['class']}))
updateDock()
$('file').addEventListener('change', () => document.body.classList.add('romSelected'))

// Keep a single live portrait. On narrow screens, show it near the ROM
// picker or the colour controls instead of below the entire form.
const portrait = $('playerPreview')
const loadout = $('loadout')
function positionPortrait() {
  if (compact.matches && (!$('home').hidden || !$('tailor').hidden)) {
    portrait.append(loadout)
  } else {
    $('mods').before(loadout)
  }
  if (compact.matches && !$('home').hidden) {
    document.querySelector('#home .baseHelp').after(portrait)
  } else if (compact.matches && !$('tailor').hidden) {
    document.querySelector('#tailor .fitting').after(portrait)
  } else {
    document.querySelector('#card .panel').prepend(portrait)
  }
}
const pageObserver = new MutationObserver(positionPortrait)
for (const id of ['home','tailor']) pageObserver.observe($(id), {attributeFilter:['hidden']})
compact.addEventListener('change', positionPortrait)
positionPortrait()
