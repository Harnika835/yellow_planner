const fs = require('fs');
const zlib = require('zlib');
const path = require('path');

const imgPath = path.join(__dirname, '../public/images/cm-city-hyderabad.png');
const data = fs.readFileSync(imgPath);

let offset = 8;
let idatBuffers = [];
while (offset < data.length) {
  const length = data.readUInt32BE(offset);
  const type = data.toString('ascii', offset + 4, offset + 8);
  if (type === 'IDAT') {
    idatBuffers.push(data.slice(offset + 8, offset + 8 + length));
  }
  offset += 8 + length + 4;
}

const idatBuffer = Buffer.concat(idatBuffers);

zlib.inflate(idatBuffer, (err, decompressed) => {
  if (err) {
    console.error(err);
    return;
  }

  const width = 120;
  const height = 120;
  const pixels = [];

  const rowBytes = 1 + width * 4;
  let prevRow = Buffer.alloc(width * 4);
  let currRow = Buffer.alloc(width * 4);

  for (let y = 0; y < height; y++) {
    const filter = decompressed[y * rowBytes];
    const rowStart = y * rowBytes + 1;

    for (let x = 0; x < width; x++) {
      const idx = x * 4;
      let r = decompressed[rowStart + idx];
      let g = decompressed[rowStart + idx + 1];
      let b = decompressed[rowStart + idx + 2];
      let a = decompressed[rowStart + idx + 3];

      if (filter === 1) {
        if (x > 0) {
          r = (r + currRow[(x - 1) * 4]) % 256;
          g = (g + currRow[(x - 1) * 4 + 1]) % 256;
          b = (b + currRow[(x - 1) * 4 + 2]) % 256;
          a = (a + currRow[(x - 1) * 4 + 3]) % 256;
        }
      } else if (filter === 2) {
        r = (r + prevRow[idx]) % 256;
        g = (g + prevRow[idx + 1]) % 256;
        b = (b + prevRow[idx + 2]) % 256;
        a = (a + prevRow[idx + 3]) % 256;
      } else if (filter === 3) {
        const left_r = x > 0 ? currRow[(x - 1) * 4] : 0;
        const left_g = x > 0 ? currRow[(x - 1) * 4 + 1] : 0;
        const left_b = x > 0 ? currRow[(x - 1) * 4 + 2] : 0;
        const left_a = x > 0 ? currRow[(x - 1) * 4 + 3] : 0;

        r = (r + Math.floor((left_r + prevRow[idx]) / 2)) % 256;
        g = (g + Math.floor((left_g + prevRow[idx + 1]) / 2)) % 256;
        b = (b + Math.floor((left_b + prevRow[idx + 2]) / 2)) % 256;
        a = (a + Math.floor((left_a + prevRow[idx + 3]) / 2)) % 256;
      } else if (filter === 4) {
        const left_r = x > 0 ? currRow[(x - 1) * 4] : 0;
        const left_g = x > 0 ? currRow[(x - 1) * 4 + 1] : 0;
        const left_b = x > 0 ? currRow[(x - 1) * 4 + 2] : 0;
        const left_a = x > 0 ? currRow[(x - 1) * 4 + 3] : 0;

        const up_r = prevRow[idx];
        const up_g = prevRow[idx + 1];
        const up_b = prevRow[idx + 2];
        const up_a = prevRow[idx + 3];

        const up_left_r = x > 0 ? prevRow[(x - 1) * 4] : 0;
        const up_left_g = x > 0 ? prevRow[(x - 1) * 4 + 1] : 0;
        const up_left_b = x > 0 ? prevRow[(x - 1) * 4 + 2] : 0;
        const up_left_a = x > 0 ? prevRow[(x - 1) * 4 + 3] : 0;

        r = (r + paethPredictor(left_r, up_r, up_left_r)) % 256;
        g = (g + paethPredictor(left_g, up_g, up_left_g)) % 256;
        b = (b + paethPredictor(left_b, up_b, up_left_b)) % 256;
        a = (a + paethPredictor(left_a, up_a, up_left_a)) % 256;
      }

      currRow[idx] = r;
      currRow[idx + 1] = g;
      currRow[idx + 2] = b;
      currRow[idx + 3] = a;

      pixels.push({ r, g, b, a });
    }
    prevRow = Buffer.from(currRow);
  }

  // Count pixels by alpha
  let transparentCount = 0;
  let opaqueCount = 0;
  let semiCount = 0;

  for (const p of pixels) {
    if (p.a === 0) transparentCount++;
    else if (p.a === 255) opaqueCount++;
    else semiCount++;
  }

  console.log(`Hyderabad Transparency check:`);
  console.log(`- Transparent pixels (alpha=0): ${transparentCount}`);
  console.log(`- Opaque pixels (alpha=255): ${opaqueCount}`);
  
  // Let's print colors of top-left 5x5 pixels
  console.log('Top-left 5x5 pixel colors (R, G, B, A):');
  for (let y = 0; y < 5; y++) {
    let line = '';
    for (let x = 0; x < 5; x++) {
      const p = pixels[y * width + x];
      line += `(${p.r},${p.g},${p.b},${p.a}) `;
    }
    console.log(line);
  }

  // Let's also check color at (20, 20)
  const p20 = pixels[20 * width + 20];
  console.log(`Pixel at (20,20): R=${p20.r}, G=${p20.g}, B=${p20.b}, A=${p20.a}`);
});

function paethPredictor(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  else if (pb <= pc) return b;
  return c;
}
