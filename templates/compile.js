const pptxgen = require('pptxgenjs');
const fs = require('fs');
const path = require('path');

const BASE_DIR = process.argv[2] || process.cwd();
const configPath = path.join(BASE_DIR, 'deck_spec.json');
const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';

const theme = config.theme;
const slideCount = config.slides || 12;

const speechRaw = fs.readFileSync(path.join(BASE_DIR, 'speech.md'), 'utf-8');
const speechLines = speechRaw.split('\n');
const speechNotes = {};
let currentSlide = '';
speechLines.forEach(line => {
  const m = line.match(/^##\s*Slide\s*(\d+)/i);
  if (m) { currentSlide = m[1]; speechNotes[currentSlide] = []; return; }
  if (currentSlide) speechNotes[currentSlide].push(line);
});

for (let i = 1; i <= slideCount; i++) {
  const num = String(i).padStart(2, '0');
  const slideModule = require(path.join(BASE_DIR, 'slides', `slide-${num}.js`));
  const slide = slideModule.createSlide(pres, theme);
  const notes = (speechNotes[i.toString()] || []).join('\n');
  if (notes) slide.addNotes(notes);
}

pres.writeFile({ fileName: path.join(BASE_DIR, 'slides', 'output', 'presentation.pptx') })
  .then(() => console.log('PPTX generated: ' + path.join(BASE_DIR, 'slides', 'output', 'presentation.pptx')))
  .catch(err => { console.error('Error:', err.message); process.exit(1); });