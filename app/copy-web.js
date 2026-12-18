// Oyun dosyalarını (bir üst klasör) uygulamanın www klasörüne kopyalar.
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..'), dst = path.join(__dirname, 'www');
fs.rmSync(dst, { recursive: true, force: true });
fs.mkdirSync(path.join(dst, 'icons'), { recursive: true });
for (const f of ['index.html', 'manifest.webmanifest', 'privacy.html']) fs.copyFileSync(path.join(src, f), path.join(dst, f));
for (const f of fs.readdirSync(path.join(src, 'icons'))) fs.copyFileSync(path.join(src, 'icons', f), path.join(dst, 'icons', f));
console.log('www hazır:', fs.readdirSync(dst).join(', '));
