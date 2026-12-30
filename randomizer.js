const reduxVersion = '1.0.0'
const trackerVersionOffset = 0x1d15
const bombDyes = {
  original: null,
  red: '#ef344c',
  blue: '#287cff',
  green: '#1db58b',
  gold: '#ffbe27',
  purple: '#a064ef',
}
function bombTone(dye, hex, seed, nonce = 0) {
  return dye === 'random'
    ? Object.values(bombDyes)[1 + stream(seed, 'bomb-dye-' + nonce)(5)]
    : dye === 'custom'
      ? hex
      : bombDyes[dye]
}
function shellPalette(tone) {
  const shell = outfit(Array(6).fill(tone))[4]
  return [
    [0.35, 0],
    [0.68, 0],
    [1, 0],
    [0.6, 0.4],
  ].map(([f, l]) => tint555(shell, f, l))
}
function tint555(word, f, l = 0) {
  return [0, 5, 10].reduce(
    (v, n) => v | (Math.min(31, Math.round(((word >> n) & 31) * f + 31 * l)) << n),
    0,
  )
}
function tintScenes(w, b, p) {
  const shade = (i, f, l = 0) => tint555(p[i], f, l)
  const put = (a, pairs) => {
    for (const [i, v] of Object.entries(pairs)) w(a + 2 * i, v)
  }
  // Keep both title palettes intact, regardless of the selected outfit.
  // Derrota: banco OBJ de Bomberman, separado de Pommy.
  put(0x12b5f0, {
    7: shade(10, 0.68),
    8: p[10],
    9: shade(7, 0.63),
    10: p[7],
    11: p[8],
    12: p[2],
    13: p[3],
    14: shade(4, 0.92),
    15: p[4],
  })
  // Pausa: banco D livre. Índices para capacete, antena e membros.
  p.forEach((v, i) => w(0x1f97ec + i * 2, v))
  b[0x487400] = 1
  // The portrait has no skin entries in bank D. Reuse those for shadows.
  put(0x1f97ec, { 5: shade(7, 0.58), 6: shade(10, 0.6) })
  const body = {
    63: 13,
    79: 12,
    78: 12,
    77: 12,
    76: 12,
    4: 12,
    80: 6,
    81: 10,
    83: 11,
    144: 5,
    145: 5,
    146: 7,
    148: 8,
    104: 9,
    103: 9,
  }
  const belt = { ...body }
  delete belt[76]
  const head = { 63: 4, 79: 3, 78: 3, 77: 2, 76: 2, 145: 14, 146: 14, 148: 15 }
  ;[head, body, belt].forEach((lut, i) => {
    b.set(
      Uint8Array.from({ length: 256 }, (_, x) => (x in lut ? 208 + lut[x] : x)),
      0x487500 + 256 * i,
    )
  })
}
// Thumb entry table: P.Animal, workshop, tracker, pause portrait.
// BG3 uses screen blocks 25–26 (0x0600c800–0x0600d7ff) in the field.
// Give P.Animal its own copy of the shared shop renderer. Block 24 holds
// the frame and glyphs, block 27 the dialog map. Never write through BG3.
function installAnimalDialog(ui) {
  const view = new DataView(ui.buffer, ui.byteOffset, ui.length)
  const shift = 0xc00
  const put = (at, word) => view.setUint16(at, word, true)
  function call(at, dest) {
    const delta = dest - at - 4
    put(at, 0xf000 | ((delta >> 12) & 2047))
    put(at + 2, 0xf800 | ((delta >> 1) & 2047))
  }
  check(ui.length === 0x2840 && view.getUint32(0x1834,true) === 0x0600c800)
  ui.copyWithin(0x1470 + shift, 0x1470, 0x1a2c)
  call(0x884, 0x1470 + shift)
  call(0x88a, 0x1590 + shift)

  // Start at tile 0 instead of 64. Keep the cursor, frame, blank cell
  // and first free glyph in sync. Tile 63 ends exactly before BG3.
  for (const at of [0x14f4,0x14fa,0x17ce,0x17fa,0x1804,0x18d2]) {
    check(ui[shift + at] >= 64 && ui[shift + at] <= 70)
    ui[shift + at] -= 64
  }
  ui[shift + 0x18da] = 63
  ui[shift + 0x19ea] = 0x3b // WINOUT: hide BG2 outside the dialog.
  for (const at of [0x15ec,0x1834]) view.setUint32(shift + at,0x0600c000,true)

  // Save and restore exactly two 2 KiB blocks in the existing scratch
  // buffer. The first loop advances both pointers by 0x800. Skip 0x1000
  // more on the VRAM side only. Arguments: r0 source, r1 destination.
  function transfer(at, vramRegister) {
    const copy = [
      0x2202, 0x0212, // r2 = 512 words
      0xc808, 0xc108, // ldmia r0!, {r3} / stmia r1!, {r3}
      0x3a01, 0xd1fb, // subs r2, 1 / bne copy
    ]
    const skip = vramRegister === 0 ? 0x1880 : 0x1889
    const code = [...copy, 0x2201, 0x0312, skip, ...copy, 0x4770]
    code.forEach((word,i) => put(at + i*2,word))
  }
  transfer(0x2800,0)
  transfer(0x2820,1)
  call(shift + 0x1616,0x2800)
  call(shift + 0x15b0,0x2820)
}

function installUI(b, w, ptr, hooks) {
  const ui = Uint8Array.from(
    atob(
      compiledUiThumb,
    ),
    (c) => c.charCodeAt(0),
  )
  const base = 0x4a0000
  const version = 'v' + reduxVersion
  check(
    version.length <= 7 &&
      String.fromCharCode(...ui.subarray(trackerVersionOffset, trackerVersionOffset + 7)) ===
        'v#.#.##',
  )
  ui.set(new TextEncoder().encode(version.padEnd(7, '\0')), trackerVersionOffset)
  check(ui.length <= 0x2070 && b.subarray(base, base + 0x2840).every((x) => x === 255))
  const graphics = new Uint8Array(0x2840)
  graphics.set(ui)
  installAnimalDialog(graphics)
  b.set(graphics, base)
  // Four cyan corners in the HUD palette, transparent over the player.
  for (let y = 0; y < 16; y++)
    for (let x = 0; x < 16; x++) {
      const u = Math.min(x, 15 - x),
        v = Math.min(y, 15 - y),
        edge = Math.min(u, v),
        span = Math.max(u, v)
      const c = span > 5 || edge > 2 ? 0 : edge !== 1 || span === 5 ? 1 : span < 3 ? 15 : 14
      const at = 0x486500 + 32 * ((y >> 3) * 2 + (x >> 3)) + 4 * (y % 8) + (x % 8 >> 1)
      b[at] = x % 2 ? b[at] | (c << 4) : c
    }
  for (const [addr, entry] of [
    [0x3fdb02, 0],
    [0x3fdb22, 4],
  ]) {
    const delta = ptr(base + entry) - 1 - addr - 4
    w(addr, 0xf000 | ((delta >> 12) & 2047))
    w(addr + 2, 0xf800 | ((delta >> 1) & 2047))
  }
  const jump = (offset) => [0, 0x4b, 0x18, 0x47, ...ui.subarray(offset, offset + 4)]
  b.set(jump(8), 0x480000)
  hooks.menus.find(([addr]) => addr === 0x487800)[1] = jump(12)
}
// Cores de destaque e respectivas sombras da paleta OBJ em campo.
function outfit(colors) {
  const pal = [
    0, 0, 0x39ce, 0x5ef7, 0x7fff, 0x1993, 0x3edc, 0x187a, 0x527f, 0x137c, 0x7986, 0x7eb1, 0x56b5,
    0x7fff, 0x187a, 0x527f,
  ]
  if (!colors) return pal
  const rgb = (s, f = 1, l = 0) =>
    [1, 3, 5].reduce((v, i, j) => {
      const c = (parseInt(s.slice(i, i + 2), 16) * 31) / 255
      return v | (Math.round(c * f + (31 - c) * l) << (5 * j))
    }, 0)
  const [helmet, suit, sleeves, boots, top, buckle] = colors
  pal[2] = rgb(helmet, 0.45)
  pal[3] = rgb(helmet, 0.74)
  pal[4] = rgb(helmet)
  pal[10] = rgb(suit)
  pal[11] = rgb(suit, 1, 0.38)
  pal[12] = rgb(sleeves, 0.67)
  pal[13] = rgb(sleeves)
  if (sleeves === '#e6b57b') {
    pal[12] = pal[5]
    pal[13] = pal[6]
  }
  pal[7] = rgb(boots)
  pal[8] = rgb(boots, 1, 0.52)
  pal[14] = rgb(top)
  pal[15] = rgb(top, 1, 0.52)
  pal[9] = rgb(buckle)
  return pal
}

// O cinto e os contornos usam o índice 1. A fivela usa o índice 9.
const bombers = [
  {
    name: 'Shirobon / White Bomber',
    colors: ['#ffffff', '#3163f7', '#ffffff', '#d61931', '#d61931', '#e6de21'],
  },
  {
    name: 'Akabon / Red Bomber',
    colors: ['#f43d3f', '#a91d30', '#ff6258', '#fa3061', '#f52a60', '#ffd549'],
  },
  {
    name: 'Aobon / Blue Bomber',
    colors: ['#277aec', '#2346b1', '#e6b57b', '#f52359', '#ff4071', '#ffcf37'],
  },
  {
    name: 'Kurobon / Black Bomber',
    colors: ['#37384c', '#202338', '#e6b57b', '#ed3559', '#ff5272', '#ffca31'],
  },
]
// Streams independentes. A cor nunca avança o sorteio de tesouros.
function stream(seed, key) {
  let s = 2166136261
  for (const x of new TextEncoder().encode(seed + '|' + key)) s = Math.imul(s ^ x, 16777619)
  return (n) => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
    return Math.floor((((t ^ (t >>> 14)) >>> 0) * n) / 4294967296)
  }
}
function mix(a, r) {
  a = a.slice()
  for (let i = a.length - 1; i > 0; i--) {
    let j = r(i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
const bases = ['Magnet', 'Pretty', 'Plasma', 'Golem', 'Fantasy'],
  bombs = ['Normal', 'Hold', 'Aqua', 'Power', 'RC', 'Landmine']
const initialIDs = [
  44,
  46,
  37,
  39,
  41,
  401,
  402,
  403,
  404,
  405,
  ...Array.from({ length: 25 }, (_, i) => 500 + i),
]
function initialFlag(id) {
  return id >= 401 ? 71 + id - 400 : id
}
// Modifies the expanded ROM in place. b = ROM bytes, o = settings, log = spoiler data.
// u and w read and write 16-bit little-endian values. ptr and link convert GBA addresses.
// Keep random streams separate so cosmetic changes never move progression items.
function generate(b, o, lang, hooks, art, itemNames) {
  const view = new DataView(b.buffer, b.byteOffset, b.length),
    u = (a) => view.getUint16(a, true),
    w = (a, x) => view.setUint16(a, x, true),
    ptr = (a) => view.getUint32(a, true) - 0x8000000,
    link = (a, x) => view.setUint32(a, x + 0x8000000, true)
  const apply = (k) => hooks[k].forEach(([a, x]) => b.set(x, a)),
    rng = (k) => stream(o.seed, k),
    pt = lang === 'PT'
  const log = { version: reduxVersion, lang, options: o }
  check(b.subarray(0x3fe000, 0x3ff000).every((v) => v === 255))
  b[0x486000] = o.animal === false ? 0 : 1
  b[0x486001] = o.globalShop ? 1 : 0
  if (o.animal === false) {
    link(ptr(0x2244bc + 40) + 32, 0x48e000)
    link(ptr(0x2244bc + 32) + 192, 0x48e400)
  }
  b[0x483004] = [0, 1, 2, 4, 96][o.speed || 0]
  b[0x483005] = o.skip ? 1 : 0
  if (o.retry) apply('retry')
  if (o.player) {
    if (!/^[A-Za-z0-9]{1,10}$/.test(o.player))
      throw Error('Use até 10 letras sem acentos ou números no nome.')
    b.set(new TextEncoder().encode(o.player + '\0'), 0x487900)
    const pixels = new Uint8Array(640)
    let x = 79 - o.player.length * 7
    for (const ch of o.player) {
      const n = ch.charCodeAt(0),
        left = b[0x3fb000 + 4 * n]
      for (let y = 0; y < 8; y++)
        for (let i = 0; i < 7; i++)
          if (left + i < 8 && b[0x215140 + 8 * n + y] & (128 >> (i + left)))
            pixels[80 * y + x + i] = 3
      x += 7
    }
    b.fill(0, 0x487a00, 0x487b40)
    for (let j = 0; j < 640; j++) {
      const x = j % 80,
        y = (j / 80) | 0
      let c = pixels[j]
      if (!c)
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++)
            if (x + dx >= 0 && x + dx < 80 && pixels[j + dy * 80 + dx]) c = 1
      b[0x487a00 + (x >> 3) * 32 + y * 4 + ((x & 7) >> 1)] |= c << ((x & 1) * 4)
    }
  }
  const selected = o.on && o.color === 1 ? rng('color')(4) : { 8: 1, 9: 2, 10: 3 }[o.color] || 0
  if (o.outfit || (o.on && o.color)) {
    const pal = outfit(
      o.outfit ? (o.shiro ? null : o.outfit) : selected ? bombers[selected].colors : null,
    )
    for (let i = 1; i < 16; i++) w(0x6dc08 + 2 * i, pal[i])
    if (!pal.every((x, i) => x === outfit()[i])) tintScenes(w, b, pal)
    log.palette = pal
  }
  const dye = o.bombDye || 'original'
  const tone = bombTone(dye, o.bombHex, o.seed, o.dyeNonce)
  if (tone) {
    check(/^#[0-9a-f]{6}$/i.test(tone))
    shellPalette(tone).forEach((v, i) => w(0x6f29c + 2 * i, v))
  }
  log.bombColor = tone || null
  const names = catalog
    .filter((x) => x.id.startsWith('02-'))
    .slice(0, 25)
    .map((x) => x.en.trim())
  installUI(b, w, ptr, hooks)
  apply('reveal')
  extras16(b, o, w, ptr)
  apply('tracker')
  check(b.subarray(0x487000, 0x4873e0).every((v) => v === 255))
  apply('menus')
  apply('labels' + lang)
  const chosen = o.inventory || []
  check(
    Array.isArray(chosen) &&
      chosen.every((id) => initialIDs.includes(id)) &&
      new Set(chosen).size === chosen.length,
  )
  const init = new Set(chosen)

  log.initial = [...init].map((id) => ({
    id,
    name: id >= 500 ? names[id - 500] : id >= 400 ? bombs[id - 400] + ' Bomb' : itemNames[id][+pt],
  }))
  b.fill(0, 0x3fea80, 0x3fea80 + 25)
  if (o.on || [...init].some((id) => id >= 500)) {
    apply('extra')
    b.fill(0, 0x3fe940, 0x3fe980)
    for (const id of init) if (id >= 500) b[0x3fea80 + id - 500] = 1
  }
  function grantItems() {
    for (const id of init)
      if (id < 500) {
        const f = initialFlag(id)
        b[0x3fe808 + (f >> 3)] |= 1 << (f & 7)
      }
  }
  if (!o.on) {
    if ([...init].some((id) => id < 500)) {
      apply('items')
      b.fill(0, 0x3fe808, 0x3fe814)
      grantItems()
    }
    return log
  }
  const labels = pt
    ? [
        'Bomba +',
        'Fogo +',
        'Botas de prata',
        'Armadura de prata',
        'Botas de ouro',
        'Armadura de ouro',
        'Vida',
        'Pocao P',
        'Pocao G',
      ]
    : [
        'Bomb-Up',
        'Fire-Up',
        'Silver Shoes',
        'Silver Armor',
        'Gold Shoes',
        'Gold Armor',
        'Heart',
        'Small Med',
        'Large Med',
      ]
  for (let i = 1; i <= 5; i++) labels.push(itemNames[8 + i][+pt])
  // Os mapas alternativos compartilham objetos. Visitar uma vez por lista.
  const chests = []
  ;[1, 5, 7, 15, 18].forEach((k, d) => {
    let a = ptr(ptr(0x2ff614) + 68 * k + 36)
    for (let count = 0; u(a) !== 65535; a += 8) {
      check(++count < 512)
      if (u(a + 4) === 0x94)
        chests.push({
          d,
          base: bases[d],
          x: u(a),
          y: u(a + 2),
          id: b[a + 6],
          a: a + 7,
          old: b[a + 7],
          item: b[a + 7],
        })
    }
  })
  check(chests.length === 26 && new Set(chests.map((c) => c.id)).size === 26)
  const place = (list, r) => {
    let bag = mix(
      list.map((c) => c.old),
      r,
    )
    list.forEach((c, i) => (c.item = bag[i]))
  }
  const first = (id) => chests.find((c) => c.item === id).d
  const start = rng('start'),
    pick = (n, min, max) => (n < 0 ? min + start(max - min + 1) : n)
  let bomb = pick(o.bomb, 1, 5),
    hp = pick(o.hp, 3, 8) * 2,
    power = pick(o.fire, 1, 5),
    count = pick(o.count, 2, 6),
    money = pick(o.money, 0, 500)
  if (o.world === 2) power = Math.max(power, 4)
  // Em baús fixos ou locais só existe um Fire-Up em Magnet.
  log.adjustments = []
  if (power === 1 && o.loot !== 2) {
    power = 2
    log.adjustments.push('Fogo inicial 1 → 2 para alcançar fogo 4 com Magnet e TwinDrag.')
  }
  const early = Math.max(0, 3 - power)
  const valid = () =>
    chests.filter((c) => c.item === 1 && c.d === 0 && c.id !== 5).length >= early &&
    first(2) < first(4) &&
    first(3) < first(5) &&
    chests.filter((c) => c.item === 1 && c.d < 3).length >= 2 &&
    first(0) < 3
  const loot = rng('loot')
  if (o.loot) {
    const pool = chests.filter((c) => c.old < 9)
    if (o.loot === 1)
      for (let d = 0; d < 5; d++)
        place(
          pool.filter((c) => c.d === d),
          loot,
        )
    else
      for (let i = 0; i < 4096; i++) {
        place(pool, loot)
        if (valid()) break
      }
  }
  // Não depender de uma recompensa atrás da passagem lateral 1:20.
  if (o.loot === 1 && !valid()) {
    const firstRoom = chests.filter((c) => c.d === 0 && c.old < 9)
    for (let i = 0; i < 128 && !valid(); i++) place(firstRoom, loot)
  }
  check(valid())
  if (o.crystals)
    place(
      chests.filter((c) => c.old >= 9),
      rng('crystals'),
    )
  check(
    chests
      .map((c) => c.item)
      .sort()
      .join() ===
      chests
        .map((c) => c.old)
        .sort()
        .join(),
  )
  for (let c of chests) {
    b[c.a] = c.item
    c.reward = labels[c.item]
  }
  log.chests = chests
  chests.forEach((c, j) => {
    check(b[0x483301 + j * 3] === c.id)
    b[0x483302 + j * 3] = c.item
  })
  // Inventário inicial. O código 1 na tabela extra é um sentinela de acesso livre.
  apply('start')
  b.fill(0, 0x3fe800, 0x3fe848)
  b.set(
    [hp, hp, count, power, money & 255, money >>> 8, bomb === 6 ? 1 : bomb, o.world ? 1 : 0],
    0x3fe800,
  )
  b[0x3fe811] = bomb === 6 ? 31 : bomb ? 1 << (bomb - 1) : 0
  grantItems()
  // 0114 is Honey's quest. Only 0115 closes the Pommy recruitment scene.
  log.skipPommy = !!(o.world || init.has(500))
  if (log.skipPommy) b[0x3fe82a] |= 32
  log.start = { hearts: hp / 2, count, power, money, bomb: bombs[bomb] || 'All' }
  const skipRadar = o.gates === 1 || o.gates === 2 || o.gates === true
  const skipDuel = o.gates === 1 || o.gates === 3 || o.gates === true
  log.cityAccess = { zeta: clearZeta(o), skipRadar, skipDuel }
  for (let f of [
    ...(log.cityAccess.zeta ? [0x14f] : []),
    ...(skipRadar ? [0x11c, 0x11e] : []),
    ...(skipDuel ? [0x123] : []),
  ])
    b[0x3fe808 + (f >> 3)] |= 1 << (f & 7)
  if (o.world) apply('towns')
  if (o.world === 2 && o.warp) {
    apply('bases')
    link(0x8930, 0x3fe900)
    for (let i = 0; i < 13; i++) w(0x3fe900 + 2 * i, i < 8 ? 0x175 + i : 0x170 + i - 8)
    // Texto exclusivo do mapa do Pommy. Nunca alterar os nomes globais.
    const table = 0x3fe500,
      text = 0x3fe600,
      slots = ptr(0x2244bc + 8 * 4) + 66 * 4
    check(
      ptr(0x3dd5c) === 0x1f9208 &&
        slots === 0x21e038 &&
        b.subarray(table, 0x3fe800).every((x) => x === 255),
    )
    const ascii = (s) => Array.from(s, (c) => (c === 'Ⓐ' ? 170 : c.charCodeAt(0)))
    b.copyWithin(table, 0x1f9208, 0x1f9308)
    link(0x3dd5c, table)
    b.set(
      [...ascii(pt ? '  Segure R + Ⓐ para a base' : '  Hold R + Ⓐ for a dungeon'), 252, 255],
      text,
    )
    link(slots, text)
    b.set([249, 32, 224, 10, 252, 255], text + 32)
    link(slots + 4, text + 32)
    const names = ptr(0x3dcf8)
    log.pommy = []
    for (let i = 0; i < 8; i++) {
      const id = b[names + 1 + i],
        src = ptr(0x1f9208 + 4 * id),
        dest = text + 64 + i * 32
      const town = String.fromCharCode(...b.slice(src, src + 8)).trim()
      const base = bases[i] || null
      const line =
        ('Ⓐ: ' + town).padEnd(12) + (base ? 'R+Ⓐ: ' + base : pt ? 'Sem atalho' : 'Town only')
      check(id < 64 && line.length <= 26)
      b.set([...ascii(line.padEnd(26)), 255], dest)
      link(table + 4 * id, dest)
      log.pommy.push({ town, base })
    }
  }
  if (o.doors) apply('doors')
  if (o.doors === 2) apply('rooms')
  // A tabela de recrutamento da história continua intacta. O menu e SELECT
  // consultam uma cópia separada e uma segunda condição por companheiro.
  const extra = (id, flag) => w(0x3fe940 + 2 * id, flag)
  if (o.world) extra(0, 1)
  const optional = [5, 10, 19, 23, 24]
  if (o.kara === 2) {
    const perm = mix(optional, rng('swap'))
    b.copyWithin(0x3fea00, 0x31b24c, 0x31b24c + 50)
    link(0x4e01c, 0x3fea00)
    log.swap = optional.map((id, j) => {
      w(0x3fea00 + 2 * perm[j], u(0x31b24c + 2 * id))
      return [names[id], names[perm[j]]]
    })
  }
  const all = Array.from({ length: 25 }, (_, i) => i),
    pool = mix(
      all.filter((i) => ![0, 3, 9, 14, 21, 22].includes(i)),
      rng('companions'),
    )
  const cross = o.quests && o.ceed
  const kit = o.world === 2 ? [1, 2, 6, 7, 8, 11, 20].filter((k) => !cross || k !== 1) : []
  for (let id of kit) extra(id, 1)
  log.free = (o.world ? [0, ...kit] : kit).map((i) => names[i])
  const available = pool.filter((i) => !kit.includes(i) && (!cross || i !== 1))
  // Oito transações. O custo e o teste de saldo precisam concordar.
  const cost = [100, 150, 200, 250, 300, 100, 200, 300],
    prices = rng('prices'),
    stock = rng('stock')
  const team = mix(available, stock).sort(
    (a, b) => Number(init.has(500 + a)) - Number(init.has(500 + b)),
  )
  const special = mix([1, 2, 3, 4, 5], stock)
    .filter((i) => bomb !== 6 && i !== bomb && !init.has(400 + i))
    .slice(0, 3)
  const goods = mix([...team.slice(0, 8 - special.length), ...special.map((i) => -i)], stock)
  // Left slots 1, 2 and 3 each appear in two different rooms.
  // Swap their bombs with single-room slots before quest trading.
  if (o.shop)
    for (const j of [1, 2, 3, 6, 7])
      if (goods[j] < 0) {
        const dest = [4, 0, 5].find((i) => goods[i] >= 0)
        check(dest !== undefined)
        ;[goods[j], goods[dest]] = [goods[dest], goods[j]]
      }

  if (o.shop) apply('shop')
  log.shop = cost.map((v, i) => {
    let price = o.prices === 1 ? 5 + prices(76) : o.prices === 2 ? 1 + prices(250) : v
    if (o.prices) {
      let a = [0x485fe, 0x48656, 0x486ae, 0x48706, 0, 0x487ca, 0x48828, 0][i]
      if (a) {
        b[a] = price - 1
        b[a + 6] = price
      } else {
        a = i === 4 ? 0x48798 : 0x488c0
        view.setInt32(a, price - 1, true)
        view.setInt32(a + 4, -price, true)
      }
    }
    return {
      product: i < 5 ? 'Comic ' + (i + 1) : ['Large Med', 'T.Beef', 'Hammer'][i - 5],
      price,
      bonus: null,
    }
  })
  if (o.kara) {
    let slots = mix(chests, rng('slots'))
    for (let id of available.filter((i) => !o.shop || !goods.includes(i))) {
      let c = slots.pop()
      extra(id, 0x180 + c.id)
      c.karabon = names[id]
    }
  }
  log.stats = all.map((i) => {
    let a = 0x55938 + i * 8,
      r = rng('stats' + i),
      old = [0, 2, 4].map((k) => b[a + k]),
      caps = [1, 3, 5].map((k) => b[a + k]),
      total = old.reduce((x, y) => x + y),
      s = old.slice()
    if (total && o.stats) {
      s = [0, 0, 0]
      if (o.stats === 1)
        while (total) {
          let k = r(3)
          if (s[k] < caps[k]) {
            s[k]++
            total--
          }
        }
      else s = caps.map((max) => 1 + r(max))
      s.forEach((v, j) => (b[a + 2 * j] = v))
    }
    return { name: names[i], old, caps, stats: s }
  })
  log.color = o.outfit ? 'custom' : selected
  log.bomber =
    o.outfit && !o.shiro
      ? bombers.slice(1).find((b) => b.colors.every((c, j) => c === o.outfit[j]))?.name ||
        'Personalizado'
      : bombers[o.outfit ? 0 : selected].name
  // Reaponta falas curtas. Os comandos de loja são mantidos no início.
  let cursor = 0x7fd000
  const accents = 'ÁÀÂÃÉÊÍÓÔÕÚÇáàâãéêíóôõúç'
  const encode = (s) =>
    Array.from(s, (c) => {
      if (accents.includes(c)) return 128 + accents.indexOf(c)
      check(c.charCodeAt(0) < 128)
      return c.charCodeAt(0)
    })
  const slot = (g, i) => ptr(0x2244bc + 4 * g) + 4 * i
  const head = (g, i, n) => b.slice(ptr(slot(g, i)), ptr(slot(g, i)) + n)
  function script(g, i, ...parts) {
    let raw = parts.flatMap((p) => (typeof p === 'string' ? encode(p) : Array.from(p)))
    raw.push(255)
    check(cursor + raw.length <= 0x7ff000)
    b.set(raw, cursor)
    link(slot(g, i), cursor)
    cursor += raw.length
  }
  const page = [251],
    line = [250],
    sfx = [224, 18, 12],
    set = (f) => [224, 3, f >> 8, f & 255]
  // O evento permanece com seu dono. Só a recompensa muda de lugar.
  const speech = (en, br) =>
    (pt ? br : en)
      .split('|')
      .flatMap((s, i) => [
        ...(i ? page : []),
        ...s.split('/').flatMap((v, j) => [...(j ? line : []), ...encode(v)]),
      ])
  const label = (id) =>
    id >= 500
      ? names[id - 500]
      : id >= 400
        ? pt
          ? ['', 'Bomba Hold', 'Bomba Aqua', 'Bomba Power', 'Bomba RC', 'Mina'][id - 400]
          : bombs[id - 400] + ' Bomb'
        : itemNames[id][+pt]
  // Keep the article on line one, leaving the full second line for the name.
  const article = (s) =>
    /^(Bomb-Up|Fire-Up|Heart|Hammer|Balloon|Comic( [1-5])?)$/.test(s)
      ? ' a'
      : /^(Silver Shoes|Gold Shoes|Silver Armor|Gold Armor|Radar|Sensor|Camera|Ring|Disinfectant|[A-Za-z]+ Crystal)$/.test(
            s,
          )
        ? ' the'
        : ''
  const receipt = (s) => [
    ...encode(pt ? 'Você recebeu' : 'You got' + article(s)),
    250,
    ...encode((!pt && s === 'Louie Photo' ? "Louie's Photo" : s) + '!'),
    ...sfx,
  ]
  const got = (id) => receipt(label(id))
  const flag = (id) => (id >= 500 ? 0x1e7 + id - 500 : id >= 400 ? 0x47 + id - 400 : id)
  const grant = (id) => [...set(flag(id)), ...(id === 44 ? [224, 4, 1, 22] : [])]
  const rewards = goods.map((id) => (id < 0 ? 400 - id : 500 + id))
  if (o.quests) {
    const rnd = rng('quests'),
      cross = !!o.ceed,
      trade = cross && o.shop && o.trade
    const locations = ['Pommy', 'Temmay I', 'Louie', 'Temmay II', 'Temmay III']
    const pool = [46, 44, 45, 41, 37]
    if (cross) {
      locations.push('Ceedrun')
      pool.push(501)
    }
    const n = pool.length
    // As duas vitrines da primeira loja só entram com saldo para ambas.
    const shops = trade && money >= log.shop[0].price + log.shop[5].price ? [0, 5] : []
    for (const j of shops) {
      locations.push('Shop ' + j)
      pool.push(rewards[j])
    }
    function route(order) {
      const reached = new Set(),
        have = new Set(),
        spheres = []
      let gold = money
      while (reached.size < order.length) {
        const sphere = []
        for (let j = 0; j < order.length; j++) {
          if (reached.has(j)) continue
          if (j === 2 && (!have.has(44) || !reached.has(1))) continue
          if ((j === 3 || j === 4) && !reached.has(2)) continue
          if (j === 5 && cross && !o.world && !skipDuel && !have.has(46)) continue
          if (j >= n && gold < log.shop[shops[j - n]].price) continue
          sphere.push(j)
        }
        if (!sphere.length) return null
        for (const j of sphere) {
          if (j >= n) gold -= log.shop[shops[j - n]].price
          reached.add(j)
          have.add(order[j])
        }
        spheres.push(sphere.map((j) => locations[j]))
      }
      return spheres
    }
    let bag
    for (let attempt = 0; attempt < 4096; attempt++) {
      const p = mix(pool, rnd)
      // A medicina é o mesmo slot em todas as cidades. Nunca anexar missão a ela.
      if (shops.length && p[n + 1] < 400) continue
      if (o.camera === 0 && p[1] !== 44) continue
      if (o.camera === 1 && p.indexOf(44) > 1) continue
      if (!skipDuel && !o.world && p.indexOf(46) > 1) continue
      if (cross && p[5] === 501) continue
      const path = route(p)
      if (path) {
        bag = p
        log.spheres = path
        break
      }
    }
    check(!!bag)
    shops.forEach((j, i) => (rewards[j] = bag[n + i]))
    // Um bônus de loja que migrou para uma conversa também precisa aparecer no SELECT.
    for (const id of bag) if (id >= 500) extra(id - 500, flag(id))
    const [forest, camera, shot, reward, copy, prize] = bag
    log.quests = bag.map((id, i) => ({
      location: locations[i],
      id,
      item: label(id),
      flag: flag(id),
    }))
    if (cross) {
      if (o.kara !== 2) {
        b.copyWithin(0x3fea00, 0x31b24c, 0x31b24c + 50)
        link(0x4e01c, 0x3fea00)
      }
      // A transição de tela limpa 121. Permitir a revanche por qualquer entrada.
      check(u(0x300956) === 0x121 && u(0x300958) === 0x8120)
      w(0x300956, 0x8120)
      w(0x300958, 0xffff)
      w(0x3fea02, flag(501))
      // 0120 continua marcando a vitória. FD encerra a cena sem equipar o prêmio à força.
      script(
        4,
        35,
        speech(
          "Ha! You saw right/through me!|I'm Ceedrun. It's been/ages since anyone beat me!|Here. You've earned it!",
          'Ha! Você adivinhou/cada golpe meu!|Sou Ceedrun. Faz tempo/que ninguém me vence.|Tome. Você mereceu!',
        ),
        page,
        grant(prize),
        got(prize),
        page,
        [224, 0, 4, 61],
      )
      script(
        4,
        45,
        speech(
          'You beat Ceedrun?!|If he joins you, his/shield can deflect the/arrows on Shura Road.',
          'Venceu o Ceedrun?!|O escudo dele rebate/as flechas na/Estrada Shura.',
        ),
      )
    }
    let a = ptr(slot(4, 1))
    check(b[a + 6] === 224 && b[a + 7] === 1 && b[a + 8] === 1 && b[a + 9] === 18)
    w(a + 8, 0x2e00)
    script(4, 8, grant(forest), got(forest))
    script(
      4,
      9,
      head(4, 9, 26),
      speech(
        "Psst! Over here! Could/you do an old photographer/a favor?|There's a little fellow/called Louie who lives/in Lost Forest.|I've been trying to get/a picture of him for ages!|Trouble is, with my/sense of direction, I'd/never find my way out!|Would you take a picture/of Louie for me?",
        'Psiu! Aqui! Pode fazer/um favor pra um velho/fotógrafo?|Na Floresta Perdida/vive um bichinho/chamado Louie.|Faz tempo que eu quero/tirar uma foto dele!|Mas, do jeito que eu/me perco, ia acabar/morando por lá!|Pode tirar uma foto/do Louie pra mim?',
      ),
      page,
      grant(camera),
      got(camera),
      page,
      speech(
        "Oh, where are my manners?/I'm Temmay!|Try to catch him with/his ears up, will you?/Ho ho!",
        'Ih, nem me apresentei!/Sou o Temmay!|Tente pegar o Louie com/as orelhas em pé, viu?/Ho, ho!',
      ),
    )
    script(
      4,
      13,
      speech(
        "Heading into Lost Forest?|Take a camera along./Louie won't pose all day!",
        'Para fotografar o Louie/na Floresta Perdida,/leve uma câmera.',
      ),
    )
    apply('camera')
    apply('photo')
    w(0x3fe9a0, flag(shot))
    // Recomprar a câmera não pode reiniciar uma foto já concluída.
    check(ptr(0x3009dc) === 0x300946)
    link(0x3009dc, 0x3fe9a4)
    w(0x3fe9a4, 0x8116)
    w(0x3fe9a6, 0x8118)
    w(0x3fe9a8, 0xffff)
    script(4, 70, got(shot))
    script(
      4,
      14,
      set(0x119),
      speech(
        'You got the picture?!/Quick, let me see!|Look at those ears!/How did you get him/to sit still?|Here, this is for you.',
        'Conseguiu a foto?!/Deixa eu ver!|Olha essas orelhas!/Como conseguiu fazer/ele ficar quieto?|Tome, é pra você.',
      ),
      page,
      grant(reward),
      got(reward),
      page,
      speech(
        "Wait! I almost forgot./There's one more thing/for you.",
        'Espere! Já ia esquecendo./Tenho mais uma coisa/pra você.',
      ),
      page,
      grant(copy),
      got(copy),
      page,
      speech(
        "You've got quite an eye!/Maybe I should hire you./Ho ho!",
        'Você leva jeito!/Quer trabalhar comigo?/Ho, ho!',
      ),
    )
    // Os materiais seguem nos mesmos índices. Cada resultado move nome e flag juntos.
    const roll = rng('workshop')
    let result
    // Testar só a permutação de receitas. Sem avançar os streams dos outros itens.
    for (let attempt = 1; attempt <= 128; attempt++) {
      result = mix([0, 1, 2, 3, 4], roll)
      log.workshop = result.map((id, i) => ({
        material: 37 + i,
        bomb: bombs[id + 1],
        flag: 72 + id,
      }))
      log.progression = solveRun(log)
      log.attempts = attempt
      if (log.progression.ok) break
      if (attempt === 128)
        throw new Error(
          'Sem rota no modelo. Revise ' +
            log.progression.blocked
              .slice(0, 3)
              .map((x) => x.at)
              .join(', '),
        )
    }
    log.workshop = result.map((id, i) => {
      const p = 0x302918 + i * 8
      check(u(p + 2) === 37 + i)
      b[p + 1] = 5 + id
      w(p + 4, 72 + id)
      return { material: 37 + i, bomb: bombs[id + 1], flag: 72 + id }
    })
  }
  if (o.shop) {
    // Cópias dos scripts da compra. As cinco HQs compartilhavam 07-026.
    const pointers = [0x4863c, 0x48694, 0x486ec, 0x48744, 0x487a4, 0x48804, 0x48864, 0x488cc]
    rewards.forEach((id, j) => {
      const f = flag(id)
      w(0x3fe980 + 2 * j, f)
      if (id >= 500) extra(id - 500, f)
      Object.assign(log.shop[j], { bonus: label(id), id, flag: f })
      const msg = [2, 3, 4, 5, 6, 27, 28, 77][j]
      if (j < 5) {
        const dest = 0x7ff000 + j * 32
        check(ptr(pointers[j]) === 0x30114e)
        b.copyWithin(dest, 0x30114e, 0x301166)
        w(dest + 12, 0x700 + msg)
        link(pointers[j], dest)
      }
      script(
        7,
        msg,
        id === 44 ? [224, 4, 1, 22] : [],
        receipt(j < 5 ? (pt ? 'HQ ' : 'Comic ') + (j + 1) : label([8, 17, 39][j - 5])),
        page,
        got(id),
      )
    })
  }
  const hideItems = !!o.hideItems,
    hidePrices = !!o.hidePrices
  market(
    b,
    link,
    w,
    o.prices || hidePrices ? log.shop : null,
    o.icons || o.shop,
    art,
    o.shop ? rewards : null,
    hideItems,
    hidePrices,
  )
  if (o.shop || o.prices || o.icons || hideItems || hidePrices || o.vendor || o.advice) {
    apply('vendor')
    // O conselho compara categorias e preços sem consultar o inventário do jogador.
    function offer(j, side) {
      const x = log.shop[j],
        id = x.id
      const name = id
        ? label(id)
        : j < 5
          ? (pt ? 'HQ ' : 'Comic ') + (j + 1)
          : label([8, 17, 39][j - 5])
      const value = !id ? (j < 5 ? 30 : 90) : id < 400 ? 250 : id >= 500 ? 145 : 115
      const opinion =
        x.price <= value
          ? pt
            ? 'Vale a pena!'
            : 'Worth it!'
          : pt
            ? 'Eu pouparia o ouro.'
            : "I'd save my gold."
      const line1 = side ? (pt ? 'Direita' : 'Right') : pt ? 'Esquerda' : 'Left'
      const product = hideItems ? '???' : name
      const cost = hidePrices ? '???' : x.price + ' G'
      return [
        ...encode(line1 + ' - ' + cost),
        250,
        ...encode(product),
        ...(o.advice ? [250, ...encode(opinion)] : []),
      ]
    }
    function sales(i, left, control, right = 5) {
      const hello = pt ? 'Boas compras!' : 'Welcome!'
      const more = pt ? 'O produto vem junto.' : 'Each item comes with a bonus!'
      const start = pt ? 'Veja as ofertas.' : 'See our offers.'
      return [
        control,
        hello,
        line,
        o.shop ? more : start,
        page,
        offer(left, false),
        page,
        offer(right, true),
      ]
    }
    const controls = [0, 1, 75].map((i) => head(7, i, 8))
    const ctrl = head(7, 0, 8)
    for (let j = 0; j < 5; j++) {
      link(0x7ff100 + j * 4, cursor)
      script(7, 0, ...sales(0, j, ctrl))
    }
    link(slot(7, 0), ptr(0x7ff100))
    for (const [i, left] of [
      [1, 6],
      [75, 7],
    ])
      script(7, i, ...sales(i, left, head(7, i, 8)))
    if (o.shop) {
      // As dez lojas compartilham a classe Large Med. O mapa e a linha
      // distinguem cada objeto, mesmo entre lojas que vendem a mesma HQ.
      const rooms = [
        [1, 25, 0],
        [1, 55, 1],
        [1, 65, 7],
        [5, 35, 1],
        [8, 25, 2],
        [9, 6, 2],
        [12, 26, 6],
        [13, 6, 3],
        [13, 36, 3],
        [17, 7, 4],
      ]
      const roll = rng('right-v091')
      const choices = mix(
        [
          ...available.map((i) => 500 + i),
          ...[1, 2, 3, 4, 5]
            .filter((i) => bomb !== 6 && i !== bomb && !init.has(400 + i) && !goods.includes(-i))
            .map((i) => 400 + i),
        ],
        roll,
      )
      const used = new Set([rewards[5]])
      const save = cursor
      cursor = 0x7fa000
      log.rightShop = rooms.map(([map, y, left], i) => {
        const id =
          i === 0
            ? rewards[5]
            : (choices.find((x) => x !== rewards[left] && !used.has(x) && !rewards.includes(x)) ??
              choices.find((x) => x !== rewards[left] && !used.has(x)))
        check(id >= 400 && id !== rewards[left])
        used.add(id)
        const row = { map, y, left, id, bonus: label(id), price: log.shop[5].price, flag: flag(id) }
        b.set([map, Math.floor(y / 10) * 10], 0x7ff200 + i * 2)
        w(0x7ff220 + 2 * i, row.flag)
        const a = 0x7ff300 + i * 16,
          icon = 0x7fb000 + i * 256
        b.set(
          hideItems ? art.mystery : id >= 500 ? art.karabon[id - 500] : art.bomb[id - 401],
          icon,
        )
        link(a, icon)
        w(a + 4, 8)
        w(a + 6, 0)
        link(a + 8, icon + 164)
        w(a + 12, 1)
        w(a + 14, 0)
        const store = (table, parts) => {
          const raw = parts.flatMap((p) => (typeof p === 'string' ? encode(p) : Array.from(p)))
          raw.push(255)
          check(cursor + raw.length <= 0x7fb000)
          link(table + i * 4, cursor)
          b.set(raw, cursor)
          cursor += raw.length
        }
        const tmp = log.shop[5]
        log.shop[5] = row
        store(0x7ff240, sales(0, left, controls[left === 6 ? 1 : left === 7 ? 2 : 0]))
        log.shop[5] = tmp
        store(0x7ff280, [receipt(label(8)), page, got(id)])
        return row
      })
      cursor = save
      apply('shelf')
    }
  }
  log.hints = []
  if (o.hints) {
    const places = pt
      ? [
          'Onde o ímã reina,',
          'No forte de Pretty,',
          'Nos salões de Plasma,',
          'Nas pedras de Golem,',
          'No fim de Fantasy,',
        ]
      : [
          'In Magnet Base,',
          'Inside Pretty Base,',
          'In Plasma’s halls,',
          'In Golem’s stone halls,',
          'Deep in Fantasy,',
        ]
    const clues = pt
      ? [
          'há espaço pra mais uma.',
          'a chama vai mais longe.',
          'os pés ficam mais leves.',
          'os golpes doem menos.',
          'há ouro pra calçar.',
          'o ouro amortece golpes.',
        ]
      : [
          'you can carry more bombs.',
          'flames reach farther.',
          'feet grow lighter.',
          'armor dulls the pain.',
          'gold glitters underfoot.',
          'gold softens the blows.',
        ]
    const choices = mix(
      chests.filter((c) => c.item < 6),
      rng('hints'),
    )
    for (let [g, i] of [
      [4, 11],
      [4, 15],
      [4, 53],
      [4, 54],
      [5, 31],
      [5, 44],
      [10, 7],
      [10, 15],
    ]) {
      let c = choices.pop(),
        lines = [places[c.d].replaceAll('’', "'"), clues[c.item]]
      script(g, i, lines[0], line, lines[1])
      log.hints.push({ g, i, lines, id: c.id })
    }
  }
  log.progression = solveRun(log)
  if (!log.progression.ok)
    throw new Error(
      'Sem rota até Fantasy. Confira ' + log.progression.blocked.map((x) => x.at).join(', '),
    )
  verifyRun(b, log, hooks)
  return log
}

function extras16(b, o, w, ptr) {
  const call = (a, to) => {
    const d = to - a - 4
    check(d >= -4194304 && d < 4194304 && !(d & 1))
    w(a, 0xf000 | ((d >> 12) & 2047))
    w(a + 2, 0xf800 | ((d >> 1) & 2047))
  }
  // Both modes use the same end-of-animation check.
  call(0x3fde22, ptr(0x4a0010) - 1)
  if (!o.on) {
    b[0x486002] = 0
    b.fill(0, 0x490000, 0x491800)
    for (let i = 0; i < 1024; i++) w(0x490000 + 2 * i, 64)
  }
  const glyphs = {
    v: '10001/10001/10001/01010/00100',
    '.': '0/0/0/0/1',
    0: '01110/10001/10001/10001/01110',
    1: '010/110/010/010/111',
    2: '11110/00001/01110/10000/11111',
    3: '11110/00001/01110/00001/11110',
    4: '10010/10010/11111/00010/00010',
    5: '11111/10000/11110/00001/11110',
    6: '01111/10000/11110/10001/01110',
    7: '11111/00001/00010/00100/00100',
    8: '01110/10001/01110/10001/01110',
    9: '01110/10001/01111/00001/01110',
  }
  const chars = Array.from('v' + reduxVersion, (c) => glyphs[c])
  const rows = Array.from({ length: 5 }, (_, j) => chars.map((c) => c.split('/')[j]).join('0'))
  const dot = (x, y) => rows[y - 2]?.[x - 3] === '1'
  b.fill(0, 0x4a3000, 0x4a30a0)
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 40; x++) {
      let c = 0
      for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) if (dot(x + j, y + k)) c = 1
      if (dot(x, y)) c = 15
      b[0x4a3000 + (x >> 3) * 32 + y * 4 + ((x & 7) >> 1)] |= c << ((x & 1) * 4)
    }
  const move = o.move || 0
  check([0, 1, 2, 3].includes(move))
  if (move) {
    // Scale r4 after the R toggle bonus, preserving the special terrain branch.
    b.set(
      [
        7,
        181,
        254,
        247,
        125,
        250,
        0,
        40,
        0,
        208,
        128,
        52,
        48,
        136,
        0,
        40,
        0,
        209,
        112,
        136,
        0,
        4,
        0,
        20,
        0,
        213,
        64,
        66,
        36,
        24,
        [0, 5, 6, 8][move],
        33,
        76,
        67,
        164,
        8,
        36,
        26,
        7,
        189,
      ],
      0x3fee80,
    )
    b.set(
      [
        7,
        181,
        254,
        247,
        93,
        250,
        0,
        40,
        0,
        208,
        128,
        52,
        40,
        136,
        0,
        40,
        0,
        209,
        104,
        136,
        0,
        4,
        0,
        20,
        0,
        213,
        64,
        66,
        36,
        24,
        [0, 5, 6, 8][move],
        33,
        76,
        67,
        164,
        8,
        36,
        26,
        7,
        189,
      ],
      0x3feec0,
    )
    for (const a of [0x8e72, 0x8ef4]) {
      call(a, a === 0x8e72 ? 0x3fee80 : 0x3feec0)
      w(a + 4, 0xe008)
    }
  }
  b[0x486004] = Number(!!(o.on && o.shop && o.traps))
  if (o.on && o.shop) {
    // Check ownership before the original balance test or any gold deduction.
    ;[0x485ee, 0x48646, 0x4869e, 0x486f6, 0x4874e, 0x487b0, 0x4880e, 0x48870].forEach((a, i) => {
      const p = 0x3fee00 + 12 * i
      call(a, p)
      w(p, 0x2100 + i)
      w(p + 2, 0x4b01)
      w(p + 4, 0x4718)
      b.copyWithin(p + 8, 0x4a0014, 0x4a0018)
    })
  }
}

// Compiled GBA user interface. installUI checks the version slot before copying it.
const compiledUiThumb = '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IC8gQiAgIENsb3NlAEZpcmUATGFuZG1pbmUATWluZQBQdXJwbGUAVmVyZGUAQnJpZ2h0ID0gZm91bmQASG9sZABHb2xkAE5vIG1hcmsgc2F2ZWQAQnJpZ2h0ID0gcmVjcnVpdGVkAFJlZABTZW0gbWFyY2Egc2FsdmEAQXF1YQBQcm9udGEAUHJhdGEAUGxhc21hAEtBUkFCT05TAENSWVNUQUxTAENSSVNUQUlTAE9GSUNJTkEgREUgQk9NQkFTAFJVTiBUUkFDS0VSAEJPTUIgV09SS1NIT1AASFAAUFJPR1JFU1NPAEcAUkMAPgA6AC8yNQB2Iy4jLiMjADIvMgAxLzIALwBObyBnb2xkIHNwZW50LgBCb21iYSBubyBpbnZlbnSMcmlvLgBTZXUgb3VybyBmb2kgbWFudGlkby4ARmluZCB0aGlzIG1hdGVyaWFsLgBGYWx0YSBvIG1hdGVyaWFsLgBBbHJlYWR5IGluIHlvdXIgYmFnLgBZb3Ugb3duIHRoaXMgYm9tYi4AVm9jkSBqjCB0ZW0gZXNzYSBib21iYS4AUmVhZHkgdG8gY3JhZnQhAFBvZGUgY3JpYXIhAFJlYWR5IABPd25lZCAARmFsdGEgAEZlaXRhIABOZWVkICAA1NRcHEoImxxKCOQaSggKHUoIOxxKCJUaSghsGkoIrRxKCM8bSghzGkoIexpKCIccSgjJG0oIExxKCEAcSghuG0oIdhtKCEccSgjVG0oIZBtKCKUbSgg7G0oI8RpKCKsaSgjEGkoIXBxKCJscSgjkGkoICh1KCDIcSgg='
