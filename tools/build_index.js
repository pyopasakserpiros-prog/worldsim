'use strict';
// usage (from project root): node tools/build_index.js [--check]
const fs = require('fs');
const checkOnly = process.argv.includes('--check');
const files = ['src/engine.js', 'src/geo_data.js', 'src/ui.js'];

const html = fs.readFileSync('index.html', 'utf8');
const OPEN_TAG = '<script>';
const CLOSE_TAG = '</script>';

// Safe indexOf/slice replacement (immune to $& / $' and literal </script> corruption)
let cursor = 0;
let out = '';
let blockIdx = 0;

while (blockIdx < files.length) {
  const openPos = html.indexOf(OPEN_TAG, cursor);
  if (openPos === -1) break;
  const closePos = html.indexOf(CLOSE_TAG, openPos + OPEN_TAG.length);
  if (closePos === -1) {
    throw new Error(`Unclosed <script> tag at offset ${openPos}`);
  }
  const body = fs.readFileSync(files[blockIdx], 'utf8');
  if (/<\/script>/i.test(body)) {
    throw new Error(`Forbidden literal </script> sequence found inside ${files[blockIdx]}`);
  }
  out += html.slice(cursor, openPos);
  out += `${OPEN_TAG}\n${body}\n  ${CLOSE_TAG}`;
  cursor = closePos + CLOSE_TAG.length;
  blockIdx++;
}
out += html.slice(cursor);

if (blockIdx !== files.length) {
  throw new Error(`expected ${files.length} inline script blocks, found ${blockIdx}`);
}
if (html.indexOf(OPEN_TAG, cursor) !== -1) {
  throw new Error('unexpected extra inline <script> block in index.html');
}

if (checkOnly) {
  if (html !== out) {
    console.error('FAIL: index.html is out of sync with src/*.js. Run: npm run build');
    process.exit(1);
  }
  console.log('PASS: index.html matches src/* 100% (3 inline <script> blocks)');
  process.exit(0);
}

const tmp = 'index.html.tmp';
fs.writeFileSync(tmp, out, 'utf8');
fs.renameSync(tmp, 'index.html');
console.log('index.html rebuilt');
