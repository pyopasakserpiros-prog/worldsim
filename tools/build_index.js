// usage (from project root): node tools/build_index.js
const fs = require('fs');
const files = ['src/engine.js', 'src/geo_data.js', 'src/ui.js'];
let html = fs.readFileSync('index.html', 'utf8');
let i = 0;
html = html.replace(/<script>([\s\S]*?)<\/script>/g, (m) => {
  if (i >= files.length) return m;
  const body = fs.readFileSync(files[i++], 'utf8');
  return '<script>\n' + body + '\n  </script>';
});
if (i !== files.length) throw new Error('expected 3 inline script blocks, found ' + i);
fs.writeFileSync('index.html', html);
console.log('index.html rebuilt');
