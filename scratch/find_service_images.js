const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../public/images');
if (!fs.existsSync(dir)) {
  console.log('Directory not found');
  process.exit(1);
}

const files = fs.readdirSync(dir);
const keywords = ['catering', 'rooms', 'decore', 'photo', 'mehendi', 'makeup', 'make', 'dj', 'service', 'cm-'];
const matched = files.filter(f => keywords.some(k => f.toLowerCase().includes(k)));

console.log('Matched files:');
console.log(matched);
