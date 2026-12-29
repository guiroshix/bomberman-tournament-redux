// Run locally with Node.js and a private copy of the supported base ROM.
// Only the web patcher's source is evaluated. ROM data stays in memory.
const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict')
const read = (n) => fs.readFileSync(path.join(__dirname, n + '.js'), 'utf8')
const {
  patch,
  crc,
  patches,
  generate,
  hooks,
  art,
  itemNames,
  solveRun,
  passage,
  bases,
  trackerVersionOffset,
  verifyRun,
  analyze,
  explore,
  routes,
  ends,
  starts,
} = Function(
  ['bps', 'patch-data', 'assets', 'market', 'solver', 'randomizer'].map(read).join(';') +
    ';return {patch,crc,patches,generate,hooks,art,itemNames,solveRun,passage,bases,trackerVersionOffset,verifyRun,analyze,explore,routes,ends,starts}',
)()
const count = Number(process.argv[3] ?? 5000)
assert(
  process.argv[2] && Number.isSafeInteger(count) && count > 0,
  'node test-progression.cjs /path/game.gba [seeds-per-language]',
)
const src = new Uint8Array(fs.readFileSync(process.argv[2])),
  entry = patches.find((x) => x.crc === crc(src))
assert(entry, 'Unsupported base ROM')
const opts = {
  player: 'Shirobon',
  bombDye: 'original',
  bombHex: '#1db58b',
  dyeNonce: 0,
  inventory: [],
  animal: true,
  startAnimal: false,
  move: 1,
  traps: 1,
  globalShop: false,
  shiro: false,
  speed: 0,
  skip: false,
  outfit: null,
  on: true,
  retry: false,
  seed: 'Alpha',
  world: 1,
  sandstorm: 0,
  doors: 1,
  loot: 2,
  crystals: 1,
  hints: 1,
  kara: 1,
  stats: 1,
  shop: 1,
  prices: 1,
  bomb: 0,
  hp: 4,
  count: 3,
  fire: 2,
  money: 100,
  color: 1,
  quests: 1,
  gates: 1,
  icons: 1,
  camera: 2,
  ceed: 1,
  trade: 1,
  warp: 0,
  hideItems: 0,
  hidePrices: 0,
  advice: 1,
  vendor: 1,
}
for (let lang of ['EN', 'PT']) {
  // The decoder must respect byteOffset and reject truncated or damaged patch files.
  const bytes = Buffer.from(entry.data[lang], 'base64')
  const base = patch(src, bytes)
  const padded = new Uint8Array(bytes.length + 16)
  padded.set(bytes, 8)
  const slice = padded.subarray(8, 8 + bytes.length)
  assert.deepEqual(patch(src, slice), base)
  assert.throws(() => patch(src, slice.subarray(0, -1)))
  slice[20] ^= 1
  assert.throws(() => patch(src, slice))
  for (let i = 0; i < count; i++) {
    // Independent streams avoid always pairing the same world and door modes.
    let state = (0x9e3779b9 ^ i) >>> 0
    const pick = (n) => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0
      return Math.floor((state / 4294967296) * n)
    }
    const o = {
      ...opts,
      seed: 'R16-' + lang + '-' + i,
      world: pick(3),
      move: pick(4),
      doors: pick(3),
      retry: !!pick(2),
      sandstorm: pick(3),
      traps: pick(2),
      shop: pick(2),
      bomb: pick(8) - 1,
      loot: pick(3),
      kara: pick(3),
      prices: pick(3),
      inventory: [[], [500], [517], [403, 404], [500, 517], [44, 46, 37, 39, 41], [501, 504, 509]][
        pick(7)
      ],
      money: [0, 50, 100, 250, 500, -1][pick(6)],
      fire: pick(5) + 1,
      trade: pick(2),
      ceed: pick(2),
      quests: pick(2),
      warp: pick(2),
      camera: pick(3),
      gates: pick(4),
      globalShop: !!pick(2),
      animal: !!pick(2),
      hidePrices: pick(2),
      hideItems: pick(2),
    }
    const rom = base.slice()
    if (i % 1000 === 0) console.log(lang, i)
    try {
      const log = generate(rom, o, lang, hooks, art, itemNames)
      assert(log.progression.ok)
      assert.equal(
        log.initial.some((x) => x.id === 517),
        o.inventory.includes(517),
      )
      assert.equal(log.skipPommy, !!(o.world || o.inventory.includes(500)))
      assert.equal(rom[0x486004], Number(!!(o.on && o.shop && o.traps)))
      if (i < 12) {
        for (const [a, b] of routes) {
          const paths = explore(new Set([a + ' → ' + b]))
          for (const path of Object.values(paths))
            assert(!path.some((x, j) => x === a && path[j + 1] === b))
        }
        const audit = analyze(log)
        assert.equal(audit.critical.length + audit.other.length, audit.pending.length)
        for (const edge of audit.critical) assert(edge.targets.length)
        assert.equal(
          audit.pending.length +
            audit.tested.length +
            audit.backtracks.length +
            audit.eventReturns.length,
          22,
        )
        assert(!audit.tested.some((e) => audit.pending.includes(e)))
        assert.equal(
          new Set([...audit.pending, ...audit.tested, ...audit.backtracks, ...audit.eventReturns])
            .size,
          22,
        )
        assert.equal(audit.backtracks.length, 9)
        assert.equal(audit.eventReturns.length, 8)
        assert.equal(audit.pending.length, o.doors === 2 ? 0 : 1)
        const excluded = new Set([
          ...audit.pending,
          ...audit.eventReturns,
          ...audit.backtracks,
          '9:92 → 9:91',
        ])
        const conservative = explore(excluded)
        assert.deepEqual(conservative, explore(new Set()))
        assert(solveRun(log, excluded).ok)
        for (const door of audit.doors.slice(0, 4)) {
          const [entry, arena, award] = door.route.slice(-3)
          for (const [a, b] of [
            [entry, arena],
            [arena, award],
          ]) {
            assert(audit.eventReturns.includes(b + ' → ' + a))
            assert(solveRun(log, new Set([a + ' → ' + b])).missing.includes('final previsto'))
          }
        }
        for (const c of [...audit.checks, ...audit.doors]) {
          assert(conservative[c.route.at(-1)] || c.route.at(-1) === '19:0')
          for (let j = 1; j < c.route.length; j++)
            assert(!excluded.has(c.route[j - 1] + ' → ' + c.route[j]))
        }
        const damage = [
          0x4a0000 + trackerVersionOffset,
          0x4a0006 + trackerVersionOffset,
          0x2fd150,
          0x2fd158,
          0x486004,
          0x486000,
          0x486001,
          0x3fe804,
          0x3fe831,
          0x3fe82a,
          0x3fe82b,
          0x3fea80,
          log.chests[0].a,
          0x483302,
          ...(o.shop ? [0x3fee08, 0x3fe980, 0x7ff220] : []),
          ...(o.prices ? [0x485fe, 0x48604, 0x48798, 0x488c4] : []),
          ...(log.progression.warp ? [0x3fe900, 0x3fe918] : []),
        ]
        for (const offset of damage) {
          const mask =
            offset === 0x3fe831 ? 128 : offset === 0x3fe82a ? 32 : offset === 0x3fe82b ? 16 : 1
          rom[offset] ^= mask
          assert.throws(() => verifyRun(rom, log, hooks), undefined, offset.toString(16))
          rom[offset] ^= mask
        }
        const cuts = [
          'Sala 19:0',
          '18:43 → 19:0',
          '9:92 → 9:93',
          '1:11 → 1:1',
          '15:72 → 15:62',
          passage('18:43', '19:0'),
          'Max',
          'BrainBomber',
          'Escavar e colocar medalhas',
          ...bases.map((b) => 'Porta de ' + b),
          ...bases.slice(0, 4).map((b) => 'Medalha de ' + b),
        ]
        for (const id of cuts)
          assert(solveRun(log, new Set([id])).missing.includes('final previsto'), id)
      }
    } catch (e) {
      console.error(lang, o.seed)
      throw e
    }
  }
  console.log(lang, count, 'OK')
}
