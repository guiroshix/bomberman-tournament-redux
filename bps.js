// BPS1 decoder shared by the browser and the Node.js progression tests.
// All offsets are byte offsets relative to the supplied Uint8Array.
const crcTable = Uint32Array.from({ length: 256 }, (_, value) => {
  for (let bit = 0; bit < 8; bit++) value = (value >>> 1) ^ (value & 1 ? 0xedb88320 : 0)
  return value
})

function crc(bytes) {
  let value = -1
  for (const byte of bytes) value = (value >>> 8) ^ crcTable[(value ^ byte) & 255]
  return (value ^ -1) >>> 0
}

function check(condition) {
  if (!condition) throw Error('Falha na verificação do patch. Nenhuma ROM foi gerada.')
}

// A clean input is never modified. Redux expands both supported games to 8 MiB.
function patch(source, bytes) {
  const footer = bytes.length - 12
  check(footer >= 4)
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const sourceCRC = view.getUint32(footer, true)
  const targetCRC = view.getUint32(footer + 4, true)
  const patchCRC = view.getUint32(footer + 8, true)
  check(view.getUint32(0) === 0x42505331)
  check(crc(bytes.subarray(0, footer + 8)) === patchCRC && crc(source) === sourceCRC)
  let cursor = 4
  // BPS integers end on a set high bit. Each continuation adds the next place value.
  function readNumber() {
    let value = 0,
      place = 1
    while (cursor < footer) {
      const byte = bytes[cursor++]
      value += (byte & 127) * place
      check(Number.isSafeInteger(value))
      if (byte & 128) return value
      place *= 128
      value += place
    }
    check(false)
  }
  function readDelta() {
    const encoded = readNumber()
    return (encoded % 2 ? -1 : 1) * Math.floor(encoded / 2)
  }
  check(readNumber() === source.length)
  const size = readNumber()
  check(size === 8 * 1024 * 1024)
  const output = new Uint8Array(size)
  const metadataLength = readNumber()
  cursor += metadataLength
  check(cursor <= footer)
  let written = 0,
    sourceOffset = 0,
    targetOffset = 0
  while (cursor < footer) {
    const instruction = readNumber()
    const length = Math.floor(instruction / 4) + 1
    check(written + length <= size)
    switch (instruction % 4) {
      case 0: // SourceRead: same offset in both files.
        check(written + length <= source.length)
        output.set(source.subarray(written, written + length), written)
        break
      case 1: // TargetRead: literal bytes in the patch.
        check(cursor + length <= footer)
        output.set(bytes.subarray(cursor, cursor + length), written)
        cursor += length
        break
      case 2: // SourceCopy: offsets accumulate across commands.
        sourceOffset += readDelta()
        check(sourceOffset >= 0 && sourceOffset + length <= source.length)
        output.set(source.subarray(sourceOffset, sourceOffset + length), written)
        sourceOffset += length
        break
      case 3: // TargetCopy may read bytes produced earlier in this same loop.
        targetOffset += readDelta()
        check(targetOffset >= 0 && targetOffset < written)
        for (let i = 0; i < length; i++) output[written + i] = output[targetOffset++]
        break
    }
    written += length
  }
  check(written === size && crc(output) === targetCRC)
  return output
}
