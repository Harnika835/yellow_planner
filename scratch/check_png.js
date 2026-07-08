const fs = require('fs');
const path = require('path');

const imgPath = path.join(__dirname, '../public/images/logo-large.png');
if (!fs.existsSync(imgPath)) {
  console.log('Image not found');
  process.exit(1);
}

const buffer = fs.readFileSync(imgPath);
// Check PNG signature
if (buffer[0] !== 0x89 || buffer[1] !== 0x50 || buffer[2] !== 0x4E || buffer[3] !== 0x47) {
  console.log('Not a PNG');
  process.exit(1);
}

// Find IHDR chunk
// IHDR starts at offset 12, length of chunk is 13 bytes
const width = buffer.readUInt32BE(16);
const height = buffer.readUInt32BE(20);
const bitDepth = buffer[24];
const colorType = buffer[25];

console.log(`Image: logo.png`);
console.log(`Dimensions: ${width}x${height}`);
console.log(`Bit Depth: ${bitDepth}`);
console.log(`Color Type: ${colorType} (${getColorTypeString(colorType)})`);

function getColorTypeString(type) {
  switch (type) {
    case 0: return 'Grayscale';
    case 2: return 'RGB';
    case 3: return 'Palette (Indexed)';
    case 4: return 'Grayscale + Alpha';
    case 6: return 'RGBA';
    default: return 'Unknown';
  }
}
