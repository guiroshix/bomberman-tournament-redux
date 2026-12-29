// Route planning runs on the generated log. verifyRun checks the resulting ROM independently.
function clearZeta(o) {
  return o.sandstorm === 2 || (!o.sandstorm && o.world === 2)
}
const dungeonData = {
  maps: {
    1: [
      [0, 1],
      [1, 11],
      [11, 21],
      [20, 21],
      [21, 31],
      [30, 31],
      [31, 32],
      [31, 41],
      [32, 42],
      [40, 41],
      [40, 50],
      [41, 51],
      [50, 51],
      [50, 60],
      [52, 62],
      [60, 61],
      [61, 62],
      [61, 71],
      [71, 72],
      [71, 81],
      [81, 91],
      [91, 92],
    ],
    5: [
      [1, 2],
      [2, 3],
      [3, 13],
      [13, 23],
      [23, 33],
      [26, 36],
      [33, 43],
      [34, 35],
      [34, 44],
      [36, 46],
      [40, 41],
      [40, 50],
      [41, 42],
      [42, 43],
      [43, 44],
      [43, 53],
      [44, 45],
      [45, 46],
      [50, 51],
      [50, 60],
      [52, 53],
      [53, 63],
      [63, 73],
      [73, 83],
      [83, 84],
      [84, 85],
    ],
    7: [
      [3, 13],
      [4, 5],
      [5, 15],
      [10, 11],
      [10, 20],
      [13, 23],
      [14, 15],
      [15, 25],
      [23, 24],
      [24, 25],
    ],
    8: [
      [40, 41],
      [40, 50],
      [41, 42],
      [42, 52],
      [50, 60],
      [51, 61],
      [52, 62],
      [54, 55],
      [60, 61],
    ],
    9: [
      [83, 84],
      [83, 93],
      [84, 94],
      [85, 95],
      [90, 91],
      [91, 92],
      [92, 93],
      [93, 103],
      [95, 105],
      [103, 104],
      [104, 105],
    ],
    15: [
      [60, 61],
      [60, 70],
      [61, 71],
      [62, 72],
      [63, 64],
      [64, 74],
      [70, 80],
      [72, 82],
      [73, 74],
      [74, 84],
      [80, 81],
      [80, 90],
      [81, 91],
      [83, 93],
      [84, 94],
      [90, 91],
      [91, 92],
      [92, 93],
      [94, 104],
      [100, 101],
      [101, 102],
      [102, 103],
      [103, 104],
    ],
    17: [
      [3, 13],
      [10, 11],
      [11, 12],
      [11, 21],
      [13, 23],
      [21, 31],
      [22, 32],
      [23, 33],
      [31, 32],
      [31, 41],
      [33, 34],
    ],
    18: [
      [3, 4],
      [3, 13],
      [12, 13],
      [12, 22],
      [13, 14],
      [14, 15],
      [15, 25],
      [21, 22],
      [21, 31],
      [23, 24],
      [24, 34],
      [25, 26],
      [26, 36],
      [30, 31],
      [30, 40],
      [31, 41],
      [32, 42],
      [34, 35],
      [34, 44],
      [35, 45],
      [36, 46],
      [37, 47],
      [41, 51],
      [42, 43],
      [43, 44],
      [44, 54],
      [46, 47],
      [46, 56],
      [51, 52],
      [52, 62],
      [53, 54],
      [53, 63],
      [55, 56],
      [55, 65],
      [63, 64],
      [64, 65],
      [64, 74],
      [73, 74],
    ],
  },
  spans: [
    [3139920, 68, 2426843881],
    [2663732, 4796, 3053614421],
    [3135984, 18, 4006244207],
    [3140192, 68, 1038906428],
    [2686936, 7840, 463701387],
    [3137736, 18, 3355294525],
    [3140328, 68, 2256537934],
    [2717508, 10744, 1390959566],
    [3137776, 18, 665982943],
    [3140396, 68, 3905206780],
    [2717508, 10744, 1390959566],
    [3137800, 18, 3633129944],
    [3140464, 68, 14078212],
    [2717508, 10744, 1390959566],
    [3137824, 18, 3362878045],
    [3140872, 68, 1024497078],
    [2768896, 8284, 2267363063],
    [3137968, 42, 3086185821],
    [3141008, 68, 3028426766],
    [2768896, 8284, 2267363063],
    [3138040, 26, 3234168580],
    [3141076, 68, 514468716],
    [2802652, 10016, 477361888],
    [3138072, 18, 1660363169],
    [449412, 12, 470601467],
    [2063732, 12, 2225299861],
    [3256908, 50, 2125587576],
    [445712, 2616, 780859997],
    [3133712, 112, 781134254],
    [3134592, 56, 4250622570],
    [3135416, 56, 1025896259],
    [3135576, 64, 1704881041],
  ],
  chests: {
    5: [0, 7, 25, 3128303],
    3: [0, 7, 31, 3128335],
    1: [0, 22, 73, 3128575],
    4: [0, 43, 75, 3128615],
    6: [1, 16, 5, 3128803],
    10: [1, 82, 31, 3128979],
    9: [1, 22, 51, 3129315],
    8: [1, 37, 51, 3129323],
    12: [2, 67, 1, 3129621],
    11: [2, 58, 15, 3129677],
    13: [2, 37, 69, 3129901],
    15: [2, 67, 99, 3130005],
    20: [3, 52, 1, 3130201],
    23: [3, 1, 15, 3130321],
    21: [3, 73, 35, 3130697],
    22: [3, 22, 49, 3130817],
    19: [3, 22, 81, 3131121],
    18: [3, 52, 81, 3131129],
    16: [3, 1, 105, 3131521],
    28: [4, 73, 5, 3131667],
    24: [4, 46, 25, 3131851],
    26: [4, 31, 31, 3131939],
    29: [4, 112, 31, 3131963],
    27: [4, 5, 47, 3132267],
    25: [4, 82, 49, 3132315],
    30: [4, 46, 75, 3132619],
  },
}
// Endereço de sala = mapa:linha*10+coluna. Os números de warp identificam os pisos.
const starts = ['1:92', '5:85', '7:20', '15:102', '18:62']
const ends = ['1:11', '5:46', '9:105', '15:82', '18:43']
const arenas = ['1:1', '5:36', '9:95', '15:72']
const awards = ['1:0', '5:26', '9:85', '15:62']
const passage = (a, b) => [a, b].sort().join(' ↔ ')
const routes = []
for (const [k, pairs] of Object.entries(dungeonData.maps))
  for (const [x, y] of pairs) routes.push([k + ':' + x, k + ':' + y])
routes.push(
  ['7:11', '7:13', 136, 137],
  ['7:14', '8:55', 142, 143],
  ['8:54', '8:52', 139, 138],
  ['8:51', '9:90', 144, 145],
  ['15:73', '17:13', 243, 244],
  ['15:93', '17:33', 245, 246],
  ['15:71', '17:11', 247, 248],
  ['17:22', '15:82', 351],
)
function room(c) {
  const k = [1, 5, c.y < 30 ? 7 : c.y < 70 ? 8 : 9, c.y < 50 ? 17 : 15, 18][c.d]
  return k + ':' + (Math.floor(c.y / 10) * 10 + Math.floor(c.x / 15))
}
// Direction matters. Reaching a boss does not prove that the return door opens.
// Isolated mGBA crossings with a prepared loadout, not end-to-end clears.
const testedDirections = ['18:64 → 18:74', '5:44 → 5:34', '5:52 → 5:53', '9:92 → 9:93']
// Tested by opening the opposite wall first. Never use these to discover a new room.
const returnOnly = new Set([
  '17:10 → 17:11',
  '15:81 → 15:80',
  '18:30 → 18:31',
  '5:35 → 5:34',
  '5:51 → 5:50',
  '17:34 → 17:33',
  '1:20 → 1:21',
  '18:47 → 18:46',
  '1:72 → 1:71',
])
const direction = (x, y) => x + ' → ' + y
// Depois do combate, o evento da medalha devolve o jogador ao exterior.
// Não presumir que a entrada da arena possa servir de saída.
const eventReturns = new Set(
  arenas.flatMap((a, i) => [direction(awards[i], a), direction(a, ends[i])]),
)
const iceReturn = '9:92 → 9:91'
function explore(disabled) {
  const adj = new Map(),
    paths = {}
  for (const [a, b, warp] of routes) {
    if (disabled.has(passage(a, b))) continue
    for (const [x, y] of warp === 351
      ? [[a, b]]
      : [
          [a, b],
          [b, a],
        ]) {
      const edge = direction(x, y)
      if (
        eventReturns.has(edge) ||
        edge === iceReturn ||
        returnOnly.has(edge) ||
        disabled.has(edge)
      )
        continue
      if (!adj.has(x)) adj.set(x, [])
      adj.get(x).push(y)
    }
  }
  // Only confirmed directions from the disputed set may discover rooms.
  const q = []
  for (const start of starts)
    if (!disabled.has('Sala ' + start)) {
      q.push(start)
      paths[start] = [start]
    }
  for (const n of q)
    for (const m of adj.get(n) || []) {
      if (disabled.has('Sala ' + m)) continue
      if (paths[m]) continue
      paths[m] = paths[n].concat(m)
      q.push(m)
    }
  return paths
}
const paths0 = explore(new Set())
function inspectLayout(b, l, require) {
  for (const [a, n, expected] of dungeonData.spans) {
    let h = 0
    for (let i = a; i < a + n; i++) h = (Math.imul(h, 31) + b[i]) >>> 0
    require(h === expected, 'mapa, passagem ou porta em ' + a.toString(16))
  }
  // Both ice exits must still point to the correct side after patching.
  for (const [offset, x, facing] of [
    [0x2fd150, 28, 3],
    [0x2fd158, 46, 1],
  ]) {
    require([x, 0, 95, 0, facing, 1, 9, 0].every((v, i) => b[offset + i] === v), 'Plasma ' +
      offset.toString(16))
  }
  require(l.chests.length === 26 &&
    new Set(l.chests.map((c) => c.id)).size === 26, 'quantidade de baús')
  for (const c of l.chests) {
    const a = c.a - 7
    require(dungeonData.chests[c.id]?.join() === [c.d, c.x, c.y, c.a].join() &&
      b[a] + 256 * b[a + 1] === c.x &&
      b[a + 2] + 256 * b[a + 3] === c.y &&
      b[a + 4] === 148 &&
      !b[a + 5] &&
      b[a + 6] === c.id, 'objeto ' + c.id)
  }
}
// Teste contrafactual. Retira uma ação por vez, ignorando a exigência de 100% dos baús.
function analyze(l) {
  const all = l.progression.layers.flatMap((x) => x.actions).filter((x) => !x.startsWith('Obter '))
  const essential = [],
    optional = []
  for (const id of all) {
    const blocked = solveRun(l, new Set([id])).missing.includes('final previsto')
    ;(blocked ? essential : optional).push(id)
  }
  const checks = l.chests.map((c) => ({
    id: c.id,
    base: c.base,
    room: room(c),
    route: paths0[room(c)],
    required: essential.includes(c.base + ' #' + c.id),
  }))
  const doors = ends.map((id, d) => ({
    base: bases[d],
    route: d < 4 ? paths0[id].concat(arenas[d], awards[d]) : paths0[id].concat('19:0'),
  }))
  const tested = [...testedDirections],
    pending = []
  ;(l.options.doors === 2 ? tested : pending).push(iceReturn)
  return {
    tested,
    backtracks: [...returnOnly],
    eventReturns: [...eventReturns],
    pending,
    critical: [],
    other: [...pending],
    essential,
    optional,
    checks,
    doors,
    withoutRequiredChests: bases.filter(
      (base) => !checks.some((c) => c.base === base && c.required),
    ),
  }
}

// Uma ação só pode usar fatos adquiridos em etapas anteriores.
// disabled is used by the test suite and spoiler log to try removing a route or reward.
// Each layer collects rewards only after every action in that layer has been evaluated.
function solveRun(l, disabled = new Set()) {
  const paths = [...disabled].some(
    (x) => x.includes('↔') || x.includes(' → ') || x.startsWith('Sala '),
  )
    ? explore(disabled)
    : paths0
  const o = l.options,
    start = l.start,
    names = l.stats.map((s) => s.name)
  const inventory = new Set(['Alpha', 'Normal']),
    seen = new Set(),
    layers = [],
    actions = []
  const k = (n) => 'K/' + n,
    item = (id) => (id >= 500 ? k(names[id - 500]) : id >= 400 ? bombs[id - 400] : 'I/' + id)
  const add = (id, need, give, cost = 0) => actions.push({ id, need, give, cost })
  let gold = start.money,
    fire = start.power
  const world = o.world,
    warp = world === 2 && !!o.warp
  for (const { id } of l.initial || []) inventory.add(item(id))
  for (const n of l.free) inventory.add(k(n))
  for (const n of start.bomb === 'All' ? bombs : [start.bomb]) inventory.add(n)
  const quest = new Map((l.quests || []).map((x) => [x.location, x.id]))
  const reward = (place, orig) => item(o.quests ? quest.get(place) : orig)
  add('Pommy', ['Alpha'], ['pommyStory', ...(l.skipPommy ? [] : [k('Pommy')]), reward('Pommy', 46)])
  add('Temmay I', ['pommyStory'], ['pedido', reward('Temmay I', 44)])
  add('Honey', ['I/46', 'pommyStory'], ['anel entregue'])
  add('Louie', ['pedido', 'I/44'], ['foto feita', reward('Louie', 45)])
  add('Temmay II', ['foto feita'], ['retorno', reward('Temmay II', 41)])
  add('Temmay III', ['retorno'], ['cópia', ...(o.quests ? [reward('Temmay III', 37)] : [])])
  const duel = [1, 3, true].includes(o.gates) || world
  add('Ceedrun', duel ? ['pommyStory'] : ['anel entregue'], [
    'duelo',
    o.quests && o.ceed ? reward('Ceedrun', 501) : k('Ceedrun'),
  ])
  for (const j of [0, 5]) {
    const loc = 'Shop ' + j
    if (quest.has(loc)) add(loc, ['Alpha'], [item(quest.get(loc))], l.shop[j].price)
  }
  add('Radar', [1, 2, true].includes(o.gates) ? ['Alpha'] : ['anel entregue'], ['radar'])
  add('Shura Road', ['radar', 'duelo', k('Ceedrun')], ['Beta'])
  add('Entrada de Magnet', ['Beta'], ['Magnet'])
  add('Elifan', ['Magnet'], [k('Elifan'), 'elfStory'])
  add('SID de Magnet', ['elfStory', 'pommyStory'], [k('P.Fangs')])
  const guards = ['P.Fangs', 'P.Sea', 'P.Dragon', 'SeaWing', 'KameKing']
  function boss(d, need) {
    const base = bases[d]
    const steps = [
      'Empurrar blocos',
      'Ala de fogo',
      'Pisos e interruptores',
      'Escadas do vulcão',
      'Corredores de Fantasy',
    ]
    const gates = [
      [k('Elifan')],
      ['fogo4', 'Aqua'],
      [k('Dorako'), k('Sharkun')],
      [k('Youni'), k('Sharkun')],
      ['Power'],
    ]
    add(steps[d], [base, ...gates[d]], ['acesso/' + base])
    add(
      'Porta de ' + base,
      [
        'acesso/' + base,
        ...(paths[ends[d]] ? [] : ['Sala ' + ends[d]]),
        ...need,
        ...(o.doors ? [] : [k(guards[d])]),
      ],
      ['sala/' + base],
    )
    if (d < 4) {
      const connected = (a, b) =>
        routes.some(([x, y]) => passage(x, y) === passage(a, b)) &&
        !disabled.has(passage(a, b)) &&
        !disabled.has(direction(a, b)) &&
        !disabled.has('Sala ' + b)
      const arena = arenas[d],
        award = awards[d]
      add(
        'Chefe de ' + base,
        ['sala/' + base, ...(connected(ends[d], arena) ? [] : ['Sala ' + arena])],
        ['vitória/' + base],
      )
      add(
        'Acesso à medalha de ' + base,
        ['vitória/' + base, ...(connected(arena, award) ? [] : ['Sala ' + award])],
        ['prêmio/' + base],
      )
      add('Medalha de ' + base, ['prêmio/' + base], ['medalha/' + base])
    }
  }
  boss(0, [k('Elifan')])
  add('Gamma e Delta', ['medalha/Magnet', k('P.Fangs')], ['Delta', k('Sharkun')])
  add('Sampei', ['Delta'], ['I/38'])
  add('Desinfetante e Kai-man', ['Delta', k('Sharkun')], [k('Kai-man'), 'kaiStory'])
  const recipes =
    l.workshop || [0, 1, 2, 3, 4].map((n) => ({ material: 37 + n, bomb: bombs[1 + n] }))
  for (const r of recipes)
    add('Oficina • ' + r.material + ' → ' + r.bomb, ['Alpha', 'I/' + r.material], [r.bomb])
  add('Big Ocean', ['kaiStory', k('Kai-man'), 'Aqua'], ['mar'])
  add('Baleia', ['mar'], [k('TwinDrag')])
  add('Pretty e P.Nucklz', ['mar'], ['Pretty', k('P.Nucklz'), 'nucklzStory'])
  add('SID de Pretty', ['kaiStory', 'nucklzStory'], [k('P.Sea')])
  boss(1, ['fogo4', 'nucklzStory'])
  add('Ilha de gelo e ovo', ['medalha/Pretty'], ['gelo', k('P.Beast'), 'beastStory'])
  add('Ponte e Dorako', ['gelo', k('P.Beast')], ['Plasma', k('Dorako'), 'dorakoStory'])
  add('SID de Plasma', ['beastStory', 'dorakoStory'], [k('P.Dragon')])
  boss(2, [k('Dorako')])
  add('Degelo e Youno', ['medalha/Plasma'], [k('Youno'), 'degelo'])
  if (!o.quests) add('Balão de Fairy Palace', ['degelo'], ['I/37'])
  add(
    'Passagem em Zeta',
    clearZeta(o) ? (world ? [k('Pommy')] : ['degelo']) : ['degelo', k('Youno')],
    ['Zeta'],
  )
  // A entrada antecipada na cidade não garante as recompensas da arena.
  add('Zeta e arena', ['Zeta', 'degelo'], ['arena', k('Sibaloon')])
  add('Cinco vitórias na arena', ['arena'], ['I/40'])
  // A renda de arena é explícita. Não pode financiar uma compra em Alpha antes de Plasma.
  add('Ita e provisões', ['arena'], ['Ita'])
  add('Teriyaki', ['Ita'], ['carne'], l.shop[6].price)
  add('Unagi e chuva', ['carne'], [k('Unagi'), 'chuva'])
  add('Vulcão e Youni', ['chuva', k('Unagi'), k('Sibaloon')], ['Golem', k('Youni'), 'youniStory'])
  add('SID de Golem', ['chuva', 'youniStory'], [k('SeaWing')])
  boss(3, ['youniStory'])
  add('Theta e duelo final', ['medalha/Golem'], ['Theta', 'duelo final'])
  add('Hammer', ['Theta'], ['I/39'], l.shop[7].price)
  add(
    'Escavar e colocar medalhas',
    ['duelo final', k('Youni'), ...bases.slice(0, 4).map((x) => 'medalha/' + x)],
    ['pedestal'],
  )
  add('KameKing', ['pedestal'], [k('KameKing'), 'Fantasy'])
  boss(4, ['pedestal', 'Power'])
  add(
    'Entrada da arena final',
    [
      'sala/Fantasy',
      ...(disabled.has('Sala 19:0') ||
      disabled.has(direction('18:43', '19:0')) ||
      disabled.has(passage('18:43', '19:0'))
        ? ['Sala 19:0']
        : []),
    ],
    ['arena final'],
  )
  add('Max', ['arena final'], ['Max vencido'])
  add('BrainBomber', ['Max vencido'], ['BrainBomber vencido'])
  add('Max e BrainBomber', ['BrainBomber vencido'], ['final previsto'])
  for (const c of l.chests) {
    // Não usar um baú de Pretty para abrir a própria ala oeste.
    const needs = [
      'acesso/' + c.base,
      ...([5, 8, 27].includes(c.id) ? ['Power'] : []),
      ...(c.id === 27 ? [k('TwinDrag')] : []),
      ...(paths[room(c)] ? [] : ['Sala ' + room(c)]),
    ]
    add(c.base + ' #' + c.id, needs, [
      'baú/' + c.id,
      ...(c.karabon ? [k(c.karabon)] : []),
      ...(c.item === 1 && c.id !== 5 ? ['fogo/' + c.id] : []),
    ])
  }
  const blocked = []
  let farm = 0
  for (let round = 0; round <= actions.length; round++) {
    const stage = [],
      next = []
    for (const a of actions) {
      if (disabled.has(a.id) || seen.has(a.id) || !a.need.every((f) => inventory.has(f))) continue
      if (a.cost > gold) {
        if (!inventory.has('arena') || a.id.startsWith('Shop ')) continue
        const n = a.cost - gold
        farm += n
        gold += n
        stage.push('Obter ' + n + ' G na arena')
      }
      gold -= a.cost
      seen.add(a.id)
      stage.push(a.id)
      next.push(...a.give)
    }
    if (!stage.length) break
    for (const f of next) inventory.add(f)
    fire = start.power + [...inventory].filter((f) => f.startsWith('fogo/')).length
    if (fire + Number(inventory.has(k('TwinDrag'))) >= 4) inventory.add('fogo4')
    layers.push({ step: layers.length + 1, actions: stage, gold, fire: Math.min(5, fire) })
  }
  for (const a of actions)
    if (!seen.has(a.id))
      blocked.push({
        at: a.id,
        needs: a.need.filter((f) => !inventory.has(f)),
        missingGold: Math.max(0, a.cost - gold),
      })
  const required = [
    'final previsto',
    'anel entregue',
    'cópia',
    k('Ceedrun'),
    'Aqua',
    'Power',
    ...l.chests.map((c) => 'baú/' + c.id),
  ]
  const missing = required.filter((x) => !inventory.has(x))
  return {
    model: reduxVersion,
    ok: !missing.length && !blocked.length,
    missing,
    blocked,
    layers,
    farm,
    warp,
    goal: 'Rota das quatro medalhas até Max e BrainBomber',
    assumptions: [
      'Vitórias em lutas e minijogos',
      'Arena repetível para obter ouro',
      'Passagens inferidas do mapa e puzzles solucionáveis nas salas',
      'O fogo do baú 5 não conta para o mínimo de Pretty',
      'Sem simulação integral de colisões ou combate',
    ],
  }
}

// Recusa divergências entre a rota planejada e os dados da ROM de saída.
function verifyRun(b, l, hooks) {
  const o = l.options,
    u = (a) => b[a] + 256 * b[a + 1]
  function require(ok, label) {
    if (!ok) throw new Error('Geração interrompida • ' + label)
  }
  require(l.cityAccess.zeta === clearZeta(o) &&
    !!(b[0x3fe831] & 128) === clearZeta(o), 'tempestade em Zeta')
  require(l.progression.ok, 'rota incompleta')
  require(l.version === reduxVersion &&
    String.fromCharCode(
      ...b.subarray(0x4a0000 + trackerVersionOffset, 0x4a0007 + trackerVersionOffset),
    ) === ('v' + reduxVersion).padEnd(7, '\0'), 'versão do tracker')
  require(b[0x486004] === Number(!!(o.shop && o.traps)), 'Unpleasant Surprises')
  require(b[0x486000] === Number(o.animal !== false) &&
    b[0x486001] === Number(!!o.globalShop), 'P.Animal / oficina')
  for (const [f, enabled] of [
    [0x11c, l.cityAccess.skipRadar],
    [0x11e, l.cityAccess.skipRadar],
    [0x123, l.cityAccess.skipDuel],
  ])
    require(!!(b[0x3fe808 + (f >> 3)] & (1 << (f & 7))) === enabled, 'evento ' + f)
  if (o.shop)
    for (let i = 0; i < 8; i++) {
      const a = 0x3fee00 + i * 12
      require(u(a) === 0x2100 + i &&
        u(a + 2) === 0x4b01 &&
        u(a + 4) === 0x4718 &&
        u(a + 8) === u(0x4a0014) &&
        u(a + 10) === u(0x4a0016), 'loja ' + i)
    }
  if (o.prices)
    for (const [i, a] of [
      0x485fe, 0x48656, 0x486ae, 0x48706, 0x48798, 0x487ca, 0x48828, 0x488c0,
    ].entries()) {
      const price = l.shop[i].price
      const v = new DataView(b.buffer, b.byteOffset, b.length)
      require(i === 4 || i === 7
        ? v.getInt32(a, true) === price - 1 && v.getInt32(a + 4, true) === -price
        : b[a] === price - 1 && b[a + 6] === price, 'preço ' + i)
    }
  inspectLayout(b, l, require)
  for (const id of [
    ...(o.retry ? ['retry'] : []),
    'tracker',
    'menus',
    'labels' + l.lang,
    'start',
    'extra',
    ...(o.doors ? ['doors'] : []),
    ...(o.doors === 2 ? ['rooms'] : []),
    ...(o.quests ? ['camera', 'photo'] : []),
    ...(o.shop ? ['shop', 'shelf'] : []),
    ...(o.world ? ['towns'] : []),
    ...(l.progression.warp ? ['bases'] : []),
  ]) {
    for (const [a, v] of hooks[id])
      require(v.every(
        (x, i) =>
          x === b[a + i] ||
          (o.shop &&
            id !== 'shelf' &&
            hooks.shelf.some(([base, bytes]) => a + i >= base && a + i < base + bytes.length)),
      ), 'rotina ' + id)
  }
  require(u(0x6d3a8) === 0x2834 && b[0x6d3aa] === 64, 'porta de Fantasy')
  if (!o.doors) require(u(0x1793c) === 0xd108, 'porta original')
  if (o.doors !== 2) require(u(0x1718a) === 0x78a0, 'salas originais')
  require(u(0x3fe804) === l.start.money &&
    b[0x3fe803] === l.start.power &&
    b[0x3fe802] === l.start.count &&
    b[0x3fe800] === l.start.hearts * 2, 'kit inicial')
  const expected = new Set(o.inventory || [])

  require(l.initial.length === expected.size &&
    l.initial.every((x) => expected.has(x.id)), 'inventário inicial')
  for (let i = 0; i < 25; i++)
    require(b[0x3fea80 + i] === Number(expected.has(500 + i)), 'Karabon inicial ' + i)
  for (const id of expected)
    if (id < 500) {
      const f = initialFlag(id)
      require(b[0x3fe808 + (f >> 3)] & (1 << (f & 7)), 'item inicial ' + id)
    }
  const address = (a) => u(a) + 65536 * u(a + 2) - 0x8000000
  require(!!(b[0x3fe82a] & 32) === !!(o.world || expected.has(500)), 'recrutamento de Pommy')
  require(!o.shop ||
    [6, 7].every((i) => l.shop[i].id < 401 || l.shop[i].id > 405), 'lojas de materiais')
  require(!!l.pommy === l.progression.warp, 'aviso do Pommy')
  if (l.progression.warp) {
    require(address(0x3dd5c) === 0x3fe500 &&
      address(0x21e038) === 0x3fe600 &&
      address(0x21e03c) === 0x3fe620, 'legenda do teleporte')
    require(l.pommy.length === 8, 'número de cidades')
    for (const [i, row] of l.pommy.entries()) {
      const p = address(0x3fe500 + 4 * b[address(0x3dcf8) + 1 + i])
      const label = String.fromCharCode(...b.slice(p, p + 26))
      require(b[p + 26] === 255 &&
        label.includes(row.town) &&
        (i < 5 ? label.includes('R+\xaa: ' + bases[i]) : !label.includes('R+')), 'destino ' +
        row.town)
    }
  }
  if (l.progression.warp)
    for (let i = 0; i < 13; i++)
      require(u(0x3fe900 + 2 * i) === (i < 8 ? 0x175 + i : 0x170 + i - 8), 'viagem de Pommy')
  for (const [i, c] of l.chests.entries()) {
    require(b[c.a] === c.item && b[0x483302 + 3 * i] === c.item, 'baú ' + c.id)
    if (c.karabon)
      require(u(0x3fe940 + 2 * l.stats.findIndex((s) => s.name === c.karabon)) ===
        384 + c.id, 'Karabon do baú')
  }
  for (const r of l.workshop || [])
    require(u(0x30291c + (r.material - 37) * 8) === r.flag &&
      r.flag === 71 + bombs.indexOf(r.bomb), 'receita ' + r.material)
  if (o.quests) require(u(0x3fe9a0) === l.quests[2].flag, 'foto de Louie')
  if (o.quests && o.ceed) require(u(0x3fea02) === 488, 'Ceedrun')
  if (o.shop) {
    // Validate physical shelves. Quest entries for Shop 0/5 alias the first room.
    const stockBombs = new Set()
    for (const row of l.rightShop)
      for (const x of [l.shop[row.left], row]) {
        if (x.id < 401 || x.id > 405) continue
        require(!stockBombs.has(x.id) &&
          !(b[0x3fe811] & (1 << (x.id - 401))) &&
          !(l.quests || []).some(
            (q) => !q.location.startsWith('Shop ') && q.id === x.id,
          ), 'bomba repetida ' + x.id)
        stockBombs.add(x.id)
      }
    require(new Set(l.rightShop.map((x) => x.id)).size === 10, 'variedade das vitrines')
    l.rightShop.forEach((x, i) =>
      require(x.id >= 400 &&
        x.id !== l.shop[x.left].id &&
        u(0x7ff220 + i * 2) === x.flag &&
        u(0x7ff200 + i * 2) === x.map + 2560 * Math.floor(x.y / 10), 'vitrine direita ' + i),
    )
  }
  if (o.shop) l.shop.forEach((x, j) => require(u(0x3fe980 + 2 * j) === x.flag, 'vitrine ' + j))
  // O roteiro usa E0 03 seguido pelo número big endian da flag.
  const data = new DataView(b.buffer, b.byteOffset, b.length),
    ptr = (a) => data.getUint32(a, true) - 0x8000000
  function writes(group, id, f) {
    let a = ptr(ptr(0x2244bc + 4 * group) + 4 * id)
    require(a >= 0 && a < b.length, 'ponteiro de diálogo')
    for (let i = a; i < Math.min(b.length - 3, a + 1024) && b[i] !== 255; i++)
      if (b[i] === 224 && b[i + 1] === 3) {
        if (b[i + 2] * 256 + b[i + 3] === f) return true
        i += 3
      }
    return false
  }
  for (const [g, id, f] of [
    [4, 71, 47],
    [5, 77, 50],
    [5, 21, 38],
    [7, 13, 40],
    [9, 27, 37],
    [4, 9, 279],
  ])
    require(writes(g, id, f), 'evento ' + g + '-' + id)
  if (o.quests)
    for (const [j, id] of [[0, 8], [1, 9], [3, 14], [4, 14], ...(o.ceed ? [[5, 35]] : [])])
      require(writes(4, id, l.quests[j].flag), 'prêmio de ' + l.quests[j].location)
  for (const n of l.free)
    require(u(0x3fe940 + 2 * l.stats.findIndex((s) => s.name === n)) === 1, 'acesso inicial a ' + n)
  for (const [j, v] of [4, 10, 15, 22, 23].entries())
    require(b[0x6d736 + 4 * j] === v, 'guardião de ' + bases[j])
}
