const groups = [
  [
    'Mundo e progressão',
    [
      [
        'world',
        'Viagens com Pommy',
        'Rotas originais|Pommy + 8 cidades|Mundo aberto + habilidades',
      ],
      [
        'sandstorm',
        'Tempestade de areia em Zeta',
        'Automático (liberar no mundo aberto)|Exigir Youno|Liberar sempre',
      ],
      [
        'doors',
        'Portas',
        'Originais|Entrar nos chefes sem a fusão|Liberar também portas internas (experimental)',
      ],
      ['loot', 'Itens dos 26 baús', 'Originais|Por fortaleza|Entre fortalezas'],
      ['crystals', 'Cinco cristais', 'Fixos|Trocar os cristais de lugar'],
      ['hints', 'Dicas de NPCs', 'Originais|8 pistas indiretas'],
    ],
    'Mesmo com as portas liberadas, você ainda precisa resolver os quebra-cabeças e cumprir os eventos da história.',
  ],
  [
    'Karabons e comércio',
    [
      ['kara', 'Karabons', 'História original|Extras em baús|Baús e 5 recrutamentos trocados'],
      ['stats', 'Atributos', 'Originais|Redistribuir pontos|Aleatório até o limite'],
      ['shop', 'Compras', 'Originais|Bônus de bombas e Karabons'],
      ['prices', 'Preços', 'Originais|Econômico • 5 a 80|Variável • 1 a 250'],
    ],
    'Aperte SELECT em campo para alternar entre os Karabons que já conseguiu. Se trocar os recrutamentos, o personagem que aparece na cena pode ser diferente daquele que entra para a equipe.',
  ],
  [
    'Equipamento inicial',
    [
      ['bomb', 'Bomba', 'Normal|Hold|Aqua|Power|RC|Landmine|Todas|Surpresa'],
      ['hp', 'Corações', '3|4|5|6|7|8|Surpresa'],
      ['count', 'Bombas simultâneas', '2|3|4|5|6|Surpresa'],
      ['fire', 'Fogo', '1|2|3|4|5|Surpresa'],
      ['money', 'Ouro', '0|50|100|250|500|Surpresa'],
      [
        'color',
        'Traje em campo',
        'Shirobon / White Bomber|Surpresa|Akabon / Red Bomber|Aobon / Blue Bomber|Kurobon / Black Bomber',
      ],
    ],
    'Se escolher Surpresa, o valor é sorteado uma vez por seed. Para mudar as cores do Bomberman e da bomba, abra a aba Traje.',
  ],
]
groups.push([
  'Missões e atalhos',
  [
    ['quests', 'Missões de Alpha e oficina', 'Originais|Misturar prêmios e receitas'],
    [
      'gates',
      'Passagens bloqueadas em Alpha e Beta',
      'Originais|Liberar as duas|Dispensar a cena do radar|Dispensar a luta de Karabons',
    ],
    ['icons', 'Ícones da loja', 'Originais sem bônus|Usar desenhos do inventário'],
    ['camera', 'Câmera', 'Fixa com Temmay|Pommy ou Temmay|Qualquer ponto acessível'],
    ['ceed', 'Prêmio do Ceedrun', 'Original|Misturar Karabon e itens'],
    ['trade', 'Misturar com a loja de Alpha', 'Não|Se o ouro inicial cobrir as duas compras'],
    ['warp', 'Atalho do Pommy para fortalezas', 'Só cidades|Segurar R e apertar A'],
  ],
  'Para fabricar bombas durante a aventura, comece com a bomba normal. Se já começar com todas, a oficina não terá novas bombas para oferecer.',
])
groups.push([
  'Vitrines e mistério',
  [
    ['hideItems', 'Produtos', 'Mostrar|Ocultar com ?'],
    ['hidePrices', 'Preços nas etiquetas', 'Mostrar|Ocultar com ???'],
    ['advice', 'Conselho do lojista', 'Sem opinião|Comentar o custo-benefício'],
    ['vendor', 'Diálogo nas lojas sem alterações', 'Padrão|Anunciar os dois lados'],
  ],
  'Escolha se quer esconder o produto, o preço ou os dois. O lojista também guarda segredo. A compra continua custando o mesmo.',
])
const help = {
  sandstorm:
    'Com a passagem livre, a tempestade já terminou quando você chega a Zeta. Você pode atravessar a cidade sem equipar Youno. Vale para novos jogos.',
  world:
    'Com as oito cidades liberadas, você começa com Pommy. Se ele já estiver na equipe inicial, o jogo pula o recrutamento e mantém a missão do anel. O mundo aberto também concede outros Karabons de exploração e pelo menos 4 níveis de fogo.',
  loot: 'Escolha se os itens só podem trocar de baú dentro da mesma fortaleza ou se também podem aparecer em outras.',
  stats:
    'Ao redistribuir os pontos, cada Karabon mantém o total que já tinha. No modo aleatório, cada atributo é sorteado separadamente e respeita o limite do Karabon.',
  shop: 'Cada loja oferece um bônus diferente na compra da poção da direita. A câmera e os outros itens de missão ficam de fora.',
  fire: 'Se os itens ficarem na fortaleza de origem, o site aumenta o fogo inicial de 1 para 2 quando necessário para chegar a Pretty.',
  quests:
    'Mistura os prêmios de Pommy, Temmay e Louie. Também muda qual bomba você recebe por cada material na oficina.',
  gates: 'Escolha se a cena do radar e a luta de Karabons são obrigatórias para passar.',
  icons:
    'Com bônus ativos, o desenho já mostra o prêmio da compra. Esta opção também troca os desenhos dos produtos comuns quando não há bônus.',
  camera:
    'O sorteio deixa a câmera em um lugar que você consegue alcançar sem precisar da foto do Louie.',
  ceed: 'Depois da batalha, você pode receber outro prêmio. Nesse caso, Ceedrun aparece em outro ponto do sorteio.',
  trade:
    'Disponível ao misturar as missões, o prêmio de Ceedrun e os bônus das lojas. Se faltar ouro para comprar os dois produtos, a loja fica fora da troca.',
  warp: 'Escolha Mundo aberto + habilidades na categoria Mundo para liberar esta opção.',
  advice:
    'O lojista dá um palpite com base no preço e no tipo de item, sem levar em conta o que você já tem.',
  vendor: 'Com bônus ou preços alterados, o vendedor já anuncia os dois lados da vitrine.',
}
const fields = []
help.traps =
  'Com bônus de loja ativos, tentar comprar uma bomba que você já tem não custa ouro. Com Unpleasant Surprises, a bomba acende o pavio e explode sozinha. Você perde meio coração e pode morrer.'

for (let [name, list, note] of groups) {
  let box = document.createElement('div')
  box.className = 'box'
  box.innerHTML = '<h2>' + name + '</h2><div class=grid></div><p>' + note + '</p>'
  for (let [id, title, s] of list) {
    fields.push(id)
    let label = document.createElement('label')
    label.textContent = title
    let el = document.createElement('select')
    el.id = id
    s.split('|').forEach((x, i) =>
      el.add(
        new Option(
          x,
          id === 'color'
            ? [0, 1, 8, 9, 10][i]
            : x === 'Surpresa'
              ? -1
              : ['hp', 'fire', 'money', 'count'].includes(id)
                ? Number(x)
                : i,
        ),
      ),
    )
    label.append(el)
    if (help[id]) {
      const note = document.createElement('small')
      note.id = id + 'Info'
      note.className = 'help'
      note.textContent = help[id]
      el.setAttribute('aria-describedby', note.id)
      label.append(note)
    }
    box.querySelector('.grid').append(label)
  }
  const btn = document.createElement('button')
  btn.textContent = ['Mundo', 'Karabons e lojas', 'Início', 'Missões', 'Vitrines'][
    $('fields').childElementCount
  ]
  btn.onclick = () => {
    for (const child of $('fields').children) child.hidden = child !== box
    for (const item of $('subtabs').children) item.setAttribute('aria-pressed', item === btn)
  }
  $('subtabs').append(btn)
  $('fields').append(box)
  if ($('fields').childElementCount === 1) btn.click()
  else box.hidden = true
}
const trapLabel = document.createElement('label')
trapLabel.innerHTML =
  'Bomba repetida na loja<select id=traps><option value=0>Cancelar sem cobrar</option><option value=1>Unpleasant Surprises</option></select><small class=help>' +
  help.traps +
  '</small>'
$('shop').parentElement.after(trapLabel)
// Manter a ordem dos códigos antigos, agrupando as passagens no painel Mundo.
$('sandstorm').parentElement.after($('gates').parentElement)
$('color').parentElement.hidden = true
let last
const karabonNames = catalog
  .filter((x) => x.id.startsWith('02-'))
  .slice(0, 25)
  .map((x) => x.en.trim())
const manualKit = new Set()
for (const [title, ids] of [
  ['Itens e materiais', initialIDs.slice(0, 5)],
  ['Bombas especiais', initialIDs.slice(5, 10)],
  ['Karabons', initialIDs.slice(10)],
]) {
  const box = document.createElement('article'),
    grid = document.createElement('div')
  box.innerHTML = '<h3>' + title + '</h3>'
  for (const id of ids) {
    const label = document.createElement('label'),
      name =
        id >= 500
          ? karabonNames[id - 500]
          : id >= 400
            ? bombs[id - 400]
            : id === 46
              ? 'Anel do Pommy'
              : itemNames[id][1]
    label.innerHTML =
      '<input type="checkbox" id="kit' +
      id +
      '"><span>' +
      name +
      '<small id="why' +
      id +
      '"></small></span>'
    label.firstChild.onchange = (e) => {
      if (e.target.checked) manualKit.add(id)
      else manualKit.delete(id)
      refresh()
    }
    grid.append(label)
  }
  box.append(grid)
  $('kitChoices').append(box)
}
$('clearKit').onclick = () => {
  manualKit.clear()
  refresh()
}
$('kitDone').onclick = () => navigate(0)
function syncKit(o) {
  const fixed = new Map()

  if (o.on) {
    if (o.world) fixed.set(500, 'Pommy')
    if (o.world === 2)
      for (const i of [1, 2, 6, 7, 8, 11, 20])
        if (i !== 1 || !(o.quests && o.ceed)) fixed.set(500 + i, 'Mundo aberto')
    for (let i = 1; i <= 5; i++)
      if (o.bomb === 6 || o.bomb === i) fixed.set(400 + i, 'Bomba inicial')
  }
  for (const id of initialIDs) {
    const e = $('kit' + id)
    e.disabled = fixed.has(id)
    e.checked = e.disabled || manualKit.has(id)
    $('why' + id).textContent = fixed.get(id) || ''
  }
  $('kitCount').textContent = new Set([...manualKit, ...fixed.keys()]).size + ' de 35 selecionados'
  $('kitHelp').textContent =
    'Para começar com o P.Animal, marque o nome dele aqui. Better P.Animal muda a habilidade quando ele entra na equipe.'
}
function options() {
  const [mode, bombDye, bombHex, dyeNonce] = globalThis.dyeState?.() || [
    'auto',
    'original',
    '#1db58b',
    0,
  ]
  return Object.assign(
    {
      player: $('player').value.trim() || 'Shirobon',
      bombDye,
      bombHex,
      dyeNonce,
      inventory: initialIDs.filter((id) => manualKit.has(id)),
      animal: $('animal').checked,
      startAnimal: manualKit.has(517),
      move: +$('move').value,
      traps: +$('traps').value,
      globalShop: $('globalShop').checked,
      shiro: $('lookName').textContent === bombers[0].name,
      speed: +$('speed').value,
      skip: $('skip').checked,
      outfit:
        mode !== 'auto'
          ? Array.from(document.querySelectorAll('#swatches input'), (e) => e.value)
          : null,
      on: $('on').checked,
      retry: $('retry').checked,
      seed: $('seed').value.trim() || 'Shirobon',
    },
    Object.fromEntries(fields.map((id) => [id, Number($(id).value)])),
  )
}
function refresh() {
  globalThis.previewDye?.()
  $('traps').disabled = !Number($('shop').value)
  $('camera').disabled = $('ceed').disabled = !Number($('quests').value)
  $('warp').disabled = +$('world').value !== 2
  $('warpInfo').textContent = $('warp').disabled
    ? help.warp
    : 'No mapa do Pommy, aperte A para ir à cidade ou segure R e aperte A para ir à base indicada. O atalho vale para as cinco primeiras cidades.'
  for (const id of ['camera', 'ceed'])
    $(id + 'Info').textContent = $(id).disabled
      ? 'Em Missões de Alpha e oficina, escolha Misturar prêmios e receitas para liberar esta opção.'
      : help[id]
  $('trade').disabled = $('ceed').disabled || !Number($('ceed').value) || !Number($('shop').value)
  last = null
  $('spoiler').disabled = true
  $('report').textContent = 'Gere a ROM para liberar o relatório.'
  let o = options()
  syncKit(o)
  showLog()
  $('mods').replaceChildren('Mods ativos')
  for (const title of [
    'Redux',
    o.inventory.length > 0 && 'Inventário inicial',
    o.animal && 'Better P.Animal',
    o.globalShop && 'Oficina global',
    $('preview').childElementCount && 'Fotos',
    o.on && 'Randomizer',
    o.on && clearZeta(o) && 'Zeta sem tempestade',
    o.on && o.world === 2 && o.warp && 'Pommy nas fortalezas',
    $('lang').value === 'PT' && 'PT-BR',
    o.retry && 'Recomeçar ao morrer',
    o.move && ['', '1.25×', '1.5×', '2×'][o.move],
    o.on && o.shop && o.traps && 'Unpleasant Surprises',
    o.speed &&
      (originalText.get($('speed').selectedOptions[0].firstChild) ||
        $('speed').selectedOptions[0].textContent),
    o.skip && 'Revelar texto com B',
    o.outfit && (originalText.get($('lookName').firstChild) || $('lookName').textContent),
    o.bombDye !== 'original' && 'Bomba colorida',
    o.on && o.hideItems && 'Itens ocultos',
    o.on && o.hidePrices && 'Preços ocultos',
  ]) {
    if (title) {
      let el = document.createElement('span')
      el.textContent = title
      $('mods').append(el)
    }
  }
  $('mode').textContent = o.on ? 'Randomizer ligado • ' + o.seed : 'Randomizer desligado'
  if (o.outfit) $('mode').textContent += ' • ' + $('lookName').textContent
  if (entry && !$('apply').disabled) $('status').textContent = entry.name + ' · ROM verificada'
}
function profile(i) {
  const presets = [
    [0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 3, 2, 1, 0, 0],
    [1, 0, 1, 2, 1, 1, 1, 1, 1, 1, -1, 4, 3, 2, 100, 1],
    [2, 0, 1, 2, 1, 1, 1, 1, 1, 1, 6, 5, 4, 4, 250, 1],
    [2, 0, 2, 2, 1, 1, 2, 2, 1, 2, -1, -1, -1, -1, -1, 1],
  ]
  fields.forEach(
    (id, j) =>
      ($(id).value =
        presets[i][j] ??
        (['warp', 'hideItems', 'hidePrices'].includes(id)
          ? 0
          : i > 0
            ? id === 'camera'
              ? 2
              : 1
            : 0)),
  )
  $('on').checked = true
  refresh()
}
document.querySelectorAll('#profiles button').forEach((btn, i) => (btn.onclick = () => profile(i)))
$('dice').onclick = () => {
  $('seed').value = crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase()
  $('on').checked = true
  refresh()
}
$('random').oninput = (e) => {
  if (['shareCode', 'readFile'].includes(e.target.id)) return
  if (e.target.id !== 'on') $('on').checked = true
  refresh()
}
for (let id of ['retry', 'lang', 'file', 'move', 'speed', 'skip', 'animal', 'globalShop'])
  $(id).addEventListener('change', refresh)
$('back').onclick = () => {
  document.querySelector('nav button').click()
  window.scrollTo(0, 0)
}
$('spoiler').onclick = () => {
  if (!last) return
  let a = document.createElement('a')
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(last, null, 2)], { type: 'application/json' }),
  )
  a.download = last.name + '.json'
  a.click()
}
$('player').oninput = refresh
profile(1)
$('on').checked = false
refresh()

function showLog() {
  const box = $('results'),
    query = $('searchLog').value.toLowerCase()
  box.replaceChildren()
  $('jsonLog').disabled = !last
  $('seedLog').textContent = last
    ? 'Seed · ' + last.options.seed + ' / ' + last.lang
    : 'Gere uma ROM com o Randomizer ligado para consultar sua seed.'
  if (!last) return
  function group(title, list) {
    title = logText(title)
    list = list.map(logText)
    const rows = list.filter(
      (x) => x.toLowerCase().includes(query) || title.toLowerCase().includes(query),
    )
    if (!rows.length) return
    const d = document.createElement('details'),
      s = document.createElement('summary')
    s.textContent = title + ' · ' + rows.length
    d.append(s)
    d.open = !!query
    for (const x of rows) {
      const p = document.createElement('p')
      p.textContent = x
      d.append(p)
    }
    box.append(d)
  }
  const l = last,
    t = l.start
  const a = l.analysis
  if (l.pommy)
    group(
      'Destinos do Pommy',
      l.pommy.map(
        (x) => 'A para ' + x.town + (x.base ? ' • R + A para ' + x.base : ' • Sem atalho'),
      ),
    )
  group('O que a rota exige para chegar ao final', a.essential)
  group('Passos que você pode pular um de cada vez', a.optional)
  group('Fortalezas sem um baú específico obrigatório', a.withoutRequiredChests)
  group(
    'Salas até cada baú • mapa:sala',
    a.checks.map(
      (c) =>
        c.base + ' #' + c.id + (c.required ? ' • necessário' : '') + ' · ' + c.route.join(' → '),
    ),
  )
  group(
    'Salas até as medalhas e Max',
    a.doors.map((c) => c.base + ' · ' + c.route.join(' → ')),
  )
  group('Passagens verificadas no mGBA', a.tested)
  group('Arenas e medalhas • voltas excluídas do cálculo', a.eventReturns)
  group('Retornos testados após abrir a passagem pelo outro lado', a.backtracks)
  if (l.options.doors === 2)
    group('Dica para a sala de gelo de Plasma', [
      'Com as portas internas liberadas, entre na sala escura e volte pela mesma abertura para sair do outro lado.',
    ])
  const riskRow = (c) => c.edge + ' · ' + c.targets.join(', ')
  group('A confirmar para chegar ao final', a.critical.filter((c) => c.blocksFinish).map(riskRow))
  group(
    'Outras passagens a confirmar nas rotas dos baús',
    a.critical.filter((c) => !c.blocksFinish).map(riskRow),
  )
  group('Passagens não confirmadas fora destas rotas', a.other)
  group(
    'Rota de progressão',
    l.progression.layers.map(
      (t) => t.step + ' • ' + t.actions.join(' → ') + ' • ' + t.gold + ' G • Fogo ' + t.fire,
    ),
  )
  group('O que a verificação de rota pressupõe', [
    ...l.progression.assumptions,
    ...l.adjustments,
    'Ouro adicional previsto • ' + l.progression.farm + ' G',
    'Receitas testadas • ' + (l.attempts || 1),
  ])
  group('Início', [
    l.bomber,
    'Cor da bomba • ' + (l.bombColor || 'original'),
    l.cityAccess.zeta ? 'Zeta sem tempestade' : 'Zeta exige Youno',
    t.bomb +
      ' • ' +
      t.hearts +
      ' corações • ' +
      t.money +
      ' G • Fogo ' +
      t.power +
      ' • Bombas ' +
      t.count,
    ...new Set([...l.free, ...l.initial.map((x) => x.name)]),
  ])
  group(
    'Missões',
    (l.quests || []).map((x) => x.location + ' → ' + x.item),
  )
  group(
    'Missões de Alpha por etapa',
    (l.spheres || []).map((x, i) => i + 1 + ' • ' + x.join(', ')),
  )
  group(
    'Oficina',
    (l.workshop || []).map((x) => 'Material ' + x.material + ' → ' + x.bomb),
  )
  if (l.rightShop)
    group(
      'Vitrine direita por loja',
      l.rightShop.map(
        (x) =>
          'Mapa ' +
          x.map +
          ' · linha ' +
          x.y +
          ' · ' +
          x.bonus +
          ' + Large Med · ' +
          x.price +
          ' G',
      ),
    )
  group(
    'Lojas',
    l.shop
      .filter((x, i) => !l.rightShop || i !== 5)
      .map((x) => x.product + ' • ' + x.price + ' G' + (x.bonus ? ' → ' + x.bonus : '')),
  )
  for (const base of bases)
    group(
      base,
      l.chests
        .filter((x) => x.base === base)
        .map(
          (x) =>
            '#' +
            x.id +
            ' (' +
            x.x +
            ', ' +
            x.y +
            ') → ' +
            x.reward +
            (x.karabon ? ' + ' + x.karabon : ''),
        ),
    )
  group(
    'Recrutamentos',
    (l.swap || []).map((x) => x.join(' → ')),
  )
  group(
    'Atributos',
    (l.stats || []).map((x) => x.name + ' • ' + x.stats.join(' / ')),
  )
  group(
    'Pistas',
    l.hints.map((x) => x.lines.join(' ') + ' → #' + x.id),
  )
  if (!box.childElementCount) box.textContent = 'Nenhum resultado.'
}
$('searchLog').oninput = showLog
$('jsonLog').onclick = () => $('spoiler').click()
// Formato posicional versionado. Valida tudo antes de atualizar controles.
const toggles = ['on', 'retry', 'animal', 'globalShop', 'skip', 'shiro']
const selectors = [...fields, 'speed']
// Positional format shared by exported settings. Preserve field order when adding options.
function cfg() {
  const o = options()
  return [
    'BT09',
    $('lang').value,
    o.seed,
    toggles.map((k) => +o[k]),
    selectors.map((k) => o[k]),
    o.outfit,
    o.inventory,
    dyeState(),
    [o.move, o.traps],
  ]
}
function loadCfg(data) {
  if (!Array.isArray(data) || ![6, 7, 8, 9].includes(data.length)) throw Error()
  const [v, lang, seed, flags, values, colors, kit = [], style, extra = [0, 0]] = data
  if (
    !Array.isArray(extra) ||
    extra.length !== 2 ||
    ![0, 1, 2, 3].includes(extra[0]) ||
    ![0, 1].includes(extra[1])
  )
    throw Error()
  if (
    style !== undefined &&
    (!Array.isArray(style) ||
      style.length !== 4 ||
      !['auto', '0', '1', '2', '3', 'custom', 'random'].includes(style[0]) ||
      ![...Object.keys(bombDyes), 'random', 'custom'].includes(style[1]) ||
      !/^#[0-9a-f]{6}$/i.test(style[2]) ||
      !Number.isInteger(style[3]) ||
      style[3] < 0 ||
      style[3] > 4294967295)
  )
    throw Error()
  if (
    !Array.isArray(kit) ||
    kit.some((id) => !initialIDs.includes(id)) ||
    new Set(kit).size !== kit.length
  )
    throw Error()
  // Códigos até 0.9.6 preservam a tempestade original.
  if (Array.isArray(values) && values.length === selectors.length - 1) values.splice(1, 0, 1)
  const ci = selectors.indexOf('color')
  const legacy = Array.isArray(values) && [2, 3, 4, 5, 6, 7].includes(values[ci])
  if (legacy) values[ci] = 0
  if (
    v !== 'BT09' ||
    !['PT', 'EN'].includes(lang) ||
    typeof seed !== 'string' ||
    !seed.trim() ||
    seed.length > 48 ||
    /[\r\n]/.test(seed)
  )
    throw Error()
  if (
    !Array.isArray(flags) ||
    flags.length !== toggles.length ||
    !flags.every((x) => x === 0 || x === 1)
  )
    throw Error()
  if (
    !Array.isArray(values) ||
    values.length !== selectors.length ||
    !values.every(
      (x, i) =>
        Number.isInteger(x) &&
        Array.from($(selectors[i]).options).some((e) => e.value === String(x)),
    )
  )
    throw Error()
  if (
    colors !== null &&
    (!Array.isArray(colors) ||
      ![6, 7].includes(colors.length) ||
      !colors.every((c) => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c)))
  )
    throw Error()
  manualKit.clear()
  kit.forEach((id) => manualKit.add(id))
  if (data.length < 9 && flags[2]) manualKit.add(517)
  $('move').value = extra[0]
  $('traps').value = extra[1]
  selectors.forEach((k, i) => ($(k).value = values[i]))
  toggles.slice(0, -1).forEach((k, i) => ($(k).checked = !!flags[i]))
  $('seed').value = seed
  $('lang').value = lang
  loadSuit(colors, flags.at(-1), style)
  $('lang').onchange()
  refresh()
  $('cfgMsg').textContent = legacy
    ? 'A cor antiga do Randomizer foi substituída por Shirobon. As demais opções foram carregadas.'
    : 'Opções carregadas. Gere a ROM novamente.'
}
$('makeCode').onclick = () => {
  const input = $('shareCode')
  input.value =
    'BT09-' + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(cfg()))))
  input.select()
  $('cfgMsg').textContent = 'Código pronto para copiar.'
}
$('useCode').onclick = () => {
  try {
    const s = $('shareCode').value.trim()
    if (!s.startsWith('BT09-')) throw Error()
    loadCfg(
      JSON.parse(
        new TextDecoder('utf8', { fatal: true }).decode(
          Uint8Array.from(atob(s.slice(5)), (x) => x.charCodeAt(0)),
        ),
      ),
    )
  } catch {
    $('cfgMsg').textContent = 'Código inválido ou de outra versão.'
  }
}
$('exportCfg').onclick = () => {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify(cfg())], { type: 'application/json' }))
  a.download = 'BT09-config.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 5000)
}
$('readCfg').onclick = () => $('readFile').click()
$('readFile').onchange = async (e) => {
  try {
    const f = e.target.files[0]
    if (!f || f.size > 4096) throw Error()
    loadCfg(JSON.parse(await f.text()))
  } catch {
    $('cfgMsg').textContent = 'Arquivo de opções inválido.'
  }
  e.target.value = ''
}
