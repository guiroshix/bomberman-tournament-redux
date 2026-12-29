// Quest save screen, indexed at native resolution. Zero is transparent.
const saveArt = {
  "colors": [
    "9880c0",
    "000000",
    "e06878",
    "f89098",
    "f8d8d0",
    "585858",
    "808080",
    "d0d0d0",
    "f8f8f8",
    "a8a8a8",
    "584028",
    "d8a068",
    "f0b880",
    "a07840",
    "f81010",
    "204050",
    "707070",
    "102838",
    "385870",
    "6888a0",
    "a0a0a0",
    "1010a8",
    "1048f8",
    "f8f010",
    "c8c810",
    "303030",
    "a09810",
    "101088",
    "c04860",
    "a01000",
    "f82820",
    "f88800",
    "f8c010",
    "f8f810",
    "787810"
  ],
  "pose": [
    "0000000000000000011110000000000000000000",
    "0000000000000000123321000000000000000000",
    "0000000000000001234332100000000000000000",
    "0000000000000001343332100000000000000000",
    "0000000000001115666666511100000000000000",
    "0000000000117888888888888711000000000000",
    "0000000001988888888888888889100000000000",
    "0000000017888777777777777888710000000000",
    "0000000198851111111111111158891000000000",
    "000000018851abccccccccccaa15881000000000",
    "00000017891a11acccccccca11a1989100000000",
    "0000001886dba11acccccca11abd687100000000",
    "0000001885bcc111cccccc111bbb587100000000",
    "0000001885bcc61cccccccc61bbb587100000000",
    "0000001885bcc81cccccccc81bbb587100000000",
    "0000001885bcc81cccccccc81bbb587100000000",
    "0000001885bcc61cccccccc61bbb587100000000",
    "0000001885bcc51cccccccb51bbb587100000000",
    "0000001885bcc11cccccccb11bbb587100000000",
    "0000001885bcc11ccccccbb11bbb587100000000",
    "0000001885bcc11ccccccbb11bbb587100000000",
    "0000001885bcc11cccccbbb11bbb587100000000",
    "0000001789dcc11ccccbbbb11bbd989100000000",
    "00000001881bcddccbbbbbbddbb1871000000000",
    "000000019881dbbbbbbbbbbbbd18791000000000",
    "0000000017889111111111111977710000000111",
    "00000000019888888888877777791000111018e1",
    "000000000011977777777777791101111ff17g10",
    "00000000000011111111111151111hh1ij1kg100",
    "00000000000181lllllllll1781hffff1j811110",
    "00000000001871lmmmlllll151hfiiiff1jiih10",
    "00000000018861mmmmmlllll11fiijiifh111110",
    "0000000018881lmmmmmlllll1hfij8jiffhh1100",
    "00000001888k1mmmmmmlllll1hfiijiifh111100",
    "0000001788711mmmmmmlllll1hffiiiff1233210",
    "000111188711551nnooo555p11hfffff12343321",
    "001233217101pp1n111opppp11hhhfhf13444321",
    "012343321001pp1o111oppp1111hhhhh13343321",
    "013444321000111qqqqq111111111h1h12333221",
    "0133433210001llllllllllll101111111222210",
    "01233322100001mmmmmllllll100011111111100",
    "001222210000011mmmmllrrl1000000000000000",
    "00011110000001k1rml11gg11000000000000000",
    "00000000000001k7k111k78k1000000000000000",
    "00000000000001k88k1178871000000000000000",
    "00000000000001g8871018881000000000000000",
    "0000000000000018881018881000000000000000",
    "000000000000001888101888k100000000000000",
    "0000000000000017881017887100000000000000",
    "000000000000001k88101k888100000000000000",
    "000000000000000188k101888100000000000000",
    "0000000000000001887101888100000000000000",
    "0000000000000001888101888k10000000000000",
    "0000000000000001888101888710000000000000",
    "0000000000000001888101888810000000000000",
    "0000000000000111111101111111000000000000",
    "0000000000011233332s11333322110000000000",
    "0000000001124433332213343333221000000000",
    "0000000112443333322123444333332100000000",
    "0000001244333333322133444333333210000000",
    "0000013433333333221233443333333221000000",
    "0000133333333332221233343333332221000000",
    "00001333333222222s1s222333322222s1000000",
    "0000011111111111111111111111111110000000"
  ],
  "icons": [
    [
      "00001110",
      "00111001",
      "01fif100",
      "1f8jif10",
      "1ijjif10",
      "1fiifh10",
      "01ffh100",
      "00111000"
    ],
    [
      "00000101",
      "00111t11",
      "01uvv1u1",
      "1uvwwvv1",
      "1v1x1wu1",
      "1v1x1wu1",
      "1tvwwv10",
      "01111100"
    ],
    [
      "00111100",
      "01vxwv10",
      "1vy11yv1",
      "1w1xxww1",
      "1w1xx1w1",
      "1vy111v1",
      "01vxwv10",
      "00111100"
    ],
    [
      "08818810",
      "8uu8ut81",
      "8uuutt81",
      "8uuttt81",
      "18ttt811",
      "018t8110",
      "00181100",
      "00011000"
    ]
  ]
}

// Draw the save screen at 1:1. CSS handles integer scaling.
function paintIndexed(canvas, rows, color) {
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  rows.forEach((row, y) => [...row].forEach((pixel, x) => {
    if (pixel === '0') return
    ctx.fillStyle = color(pixel, x, y)
    ctx.fillRect(x, y, 1, 1)
  }))
}

function saveColor(pixel) {
  return '#' + saveArt.colors[parseInt(pixel, 36)]
}

function gbaColor(word) {
  return 'rgb(' + [0,5,10].map(shift => Math.round(((word >> shift) & 31) * 255 / 31)).join(',') + ')'
}

function paintSavePlayer(colors, tone) {
  const shell = tone && shellPalette(tone).map(gbaColor)
  // The helmet and sleeves share whites, as do the bobble and gloves.
  function shade(index, factor) {
    const hex = colors[index]
    return 'rgb(' + [1,3,5].map(i => Math.round(parseInt(hex.slice(i,i+2),16)*factor)).join(',') + ')'
  }
  paintIndexed($('mascot'), saveArt.pose, (pixel, x, y) => {
    if (shell && 'hfij'.includes(pixel)) return shell['hfij'.indexOf(pixel)]
    if (colors) {
      if ('234s'.includes(pixel)) return shade(y < 6 ? 4 : 3, {2:.8,3:1,4:1.35,s:.6}[pixel])
      if ('7896kg'.includes(pixel) && (y < 29 || x < 21 || y > 42))
        return shade(y < 29 ? 0 : 2, {7:.8,8:1,9:.67,6:.5,k:.62,g:.44}[pixel])
      if ('lmr'.includes(pixel)) return shade(1, {l:1,m:.72,r:.56}[pixel])
      if ('noq'.includes(pixel)) return shade(5, {n:1,o:.82,q:.6}[pixel])
    }
    return saveColor(pixel)
  })
}

// Shop icons use a fixed 4-bit Huffman tree (36 bytes including the header).
// Read each little-endian word MSB first, then the RGB555 palette.
// The hammer is the eighth shop product, outside the key item table.
function itemIcon(id) {
  const bytes = id >= 500 ? art.karabon[id-500] : id >= 401 ? art.bomb[id-401] : id === 39 ? art.icons[7] : art.key[id]
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 16
  canvas.setAttribute('aria-hidden','true')
  const ctx = canvas.getContext('2d')
  for (let n = 0; n < 256; n++) {
    const index = (bytes[36 + ((n >> 1) ^ 3)] >> (4 * (1 - (n & 1)))) & 15
    if (!index) continue
    const offset = 164 + index * 2
    ctx.fillStyle = gbaColor(bytes[offset] | (bytes[offset+1] << 8))
    ctx.fillRect((n & 7) + ((n >> 3) & 8), ((n >> 3) & 7) + ((n >> 4) & 8), 1, 1)
  }
  return canvas
}

function initSavePanel() {
  saveArt.icons.forEach((rows,i) => paintIndexed($('stat'+i), rows, saveColor))
  for (const id of initialIDs) $('kit'+id).after(itemIcon(id))
}

function updateSavePanel(o) {
  const power = o.world === 2 && o.fire >= 0 ? Math.max(o.fire,4) :
    o.fire === 1 && o.loot !== 2 ? 2 : o.fire
  const stats = o.on ? [o.count, power, o.money, o.hp] : [2,2,0,3]
  stats.forEach((value,i) => { $('value'+i).textContent = value < 0 ? '?' : value })
  const selected = initialIDs.filter(id => $('kit'+id).checked)
  $('num').textContent = selected.length
  $('bag').replaceChildren(...selected.map(id => {
    const icon = itemIcon(id)
    const label = $('kit'+id).parentElement.querySelector('span').firstChild.textContent
    icon.title = label
    icon.removeAttribute('aria-hidden')
    icon.setAttribute('role','img')
    icon.setAttribute('aria-label',label)
    return icon
  }))
}
