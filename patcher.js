// The image is stored at the end of the file to keep the event handlers readable.
const pages = [
  'home',
  'random',
  'initialPanel',
  'extras',
  'tailor',
  'logpanel',
  'controls',
  'guidePanel',
]
// IDs used by navigate() are stable even though reference links live in the masthead.
const tabs = [...document.querySelectorAll('nav button'), ...document.querySelectorAll('#reference button')]
function navigate(i) {
  pages.forEach((id, j) => {
    $(id).hidden = i !== j
    tabs[j].classList.toggle('active', i === j)
    tabs[j].setAttribute('aria-pressed', i === j)
  })

  window.scrollTo(0, 0)
}
tabs.forEach((b, i) => (b.onclick = () => navigate(i)))
$('doneExtras').onclick = () => navigate(0)
async function sha(s) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', s)), (x) =>
    x.toString(16).padStart(2, '0'),
  ).join('')
}
let source,
  entry,
  ver = 0
const shot = document.querySelector('.guide img'),
  original = shot.src
$('lang').onchange = () => {
  const pt = $('lang').value === 'PT'
  $('apply').textContent = pt ? 'Aplicar patch' : 'Patch ROM'
  shot.src = pt
    ? controlsPreviewPT()
    : original
  if (!$('apply').disabled) $('status').textContent = entry.name + ' · ROM verificada'
}
$('file').onchange = async () => {
  let seq = ++ver
  $('apply').disabled = true
  $('status').textContent = 'Verificando…'
  try {
    let f = $('file').files[0]
    if (f?.size !== 4194304) throw Error('Selecione uma ROM limpa de 4 MiB. Extraia o ZIP antes.')
    let s = new Uint8Array(await f.arrayBuffer()),
      hash = globalThis.crypto?.subtle ? await sha(s) : null,
      c = crc(s)
    if (seq !== ver) return
    entry = patches.find((p) => p.crc === c && (!hash || hash === p.sha))
    if (!entry) throw Error('ROM incompatível. Use uma das duas versões originais.')
    source = s
    $('status').textContent = entry.name + ' · ROM verificada'
    $('apply').disabled = false
  } catch (e) {
    $('status').textContent = e.message
  }
}
$('apply').onclick = async () => {
  if (loading) {
    $('status').textContent = 'Aguarde a conversão das fotos.'
    return
  }
  const btn = $('apply'),
    lang = $('lang').value,
    o = options()
  btn.disabled = true
  btn.className = 'busy'
  document.querySelector('main').inert = true
  try {
    await new Promise((r) =>
      setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650),
    )
    let out = patch(
      source,
      Uint8Array.from(atob(entry.data[lang]), (ch) => ch.charCodeAt(0)),
    )
    if (globalThis.crypto?.subtle)
      check(
        (await sha(out)) ===
          {
            EN: 'cd14febf101443302b9151cbbcd881386f88d73161c16891e14cf52776195284',
            PT: '8a40ee830028291022d842318e0c52676ecc93b0fc25974b4a71fa9d5c529897',
          }[lang],
      )
    last = null
    showLog()
    $('spoiler').disabled = true
    $('report').textContent = 'Verificando a rota…'
    let log = generate(out, o, lang, hooks, art, itemNames)
    await decorate(out, o, log)
    if (o.on) {
      verifyRun(out, log, hooks)
      log.analysis = analyze(log)
    }
    let name =
      'BT-Redux-' +
      reduxVersion.replaceAll('.', '') +
      '-' +
      lang +
      '-' +
      o.player +
      (o.inventory.length && !o.on ? '-kit' + crc(out).toString(16) : '') +
      (o.globalShop ? '-forge' : '') +
      (!o.animal ? '-noMark' : '') +
      (album.length ? '-photos' + crc(out).toString(16) : '') +
      (o.move ? '-move' + o.move : '') +
      (o.animal && !o.startAnimal ? '-later' : '') +
      (o.on && o.shop && o.traps ? '-traps' : '') +
      (o.speed ? '-txt' + o.speed : '') +
      (o.skip ? '-B' : '') +
      (o.outfit || o.bombDye !== 'original' ? '-look' + crc(out).toString(16) : '') +
      (o.retry ? '-retry' : '') +
      (o.on ? '-' + o.seed.replace(/[^a-zA-Z0-9_-]/g, '_') + '-' + crc(out).toString(16) : '')
    if (o.on) {
      last = { name, ...log }
      $('searchLog').value = ''
      showLog()
      $('spoiler').disabled = false
      $('report').textContent =
        'Rota no modelo • ' + log.progression.layers.length + ' etapas • ' + o.seed
    }
    let a = document.createElement('a')
    a.download = name + '.gba'
    a.href = URL.createObjectURL(new Blob([out], { type: 'application/octet-stream' }))
    a.textContent = 'Baixar novamente'
    $('status').replaceChildren(name + ' · 8 MiB · ', a)
    if (o.on)
      $('status').append(
        document.createTextNode(
          ' • Rota no modelo em ' +
            log.progression.layers.length +
            ' etapas. ' +
            log.adjustments.join(' '),
        ),
      )
    a.click()
    btn.className = 'pop'
  } catch (e) {
    btn.className = ''
    $('status').textContent = $('report').textContent = e.message
  } finally {
    btn.disabled = false
    document.querySelector('main').inert = false
  }
}

// Reuse each caption in the viewer so the two languages stay in sync.
function initGallery() {
  const shots = Array.from(document.querySelectorAll('#screens figure'))
  const dialog = $('zoomShot')
  let current = 0
  function show(index) {
    current = (index + shots.length) % shots.length
    const shot = shots[current]
    dialog.querySelector('img').src = shot.querySelector('img').src
    $('shotTitle').innerText = shot.querySelector('b').innerText
    $('shotNote').innerText = shot.querySelector('figcaption').innerText
    dialog.querySelector('output').textContent = current + 1 + ' / ' + shots.length
  }
  $('viewScreens').onclick = () => {
    navigate(pages.indexOf('guidePanel'))
    $('screens').querySelector('h2').focus({ preventScroll: true })
    $('screens').scrollIntoView()
  }
  shots.forEach((shot, index) => {
    shot.querySelector('button').onclick = () => {
      show(index)
      dialog.showModal()
    }
  })
  $('prevShot').onclick = () => show(current - 1)
  $('nextShot').onclick = () => show(current + 1)
  dialog.onkeydown = (event) => {
    if (event.key === 'ArrowLeft') show(current - 1)
    if (event.key === 'ArrowRight') show(current + 1)
  }
}
initGallery()

// Embedded PNG for the Portuguese controls panel.
function controlsPreviewPT() {
  return 'data:image/png;base64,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'
}
