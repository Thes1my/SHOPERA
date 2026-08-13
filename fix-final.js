const fs = require('fs');

// Build the HTML entity "'" without using literal "&" (avoids HTML entity decoding)
const apos = '\x26apos;';
const sq = '\x27';

// Fix settings page: "l'ac" -> "l'ac"
let s = fs.readFileSync('src/app/admin/settings/page.tsx', 'utf8');
const before = s;
s = s.split('l' + sq + 'ac').join('l' + apos + 'ac');
if (s !== before) {
  fs.writeFileSync('src/app/admin/settings/page.tsx', s);
  console.log('Settings: apostrophe fixed');
} else {
  console.log('Settings: NO CHANGE - pattern not found');
}

// Fix product page: "n'existe" -> "n'existe"
let p = fs.readFileSync('src/app/product/[id]/page.tsx', 'utf8');
const beforeP = p;
p = p.split('n' + sq + 'existe').join('n' + apos + 'existe');
if (p !== beforeP) {
  fs.writeFileSync('src/app/product/[id]/page.tsx', p);
  console.log('Product: apostrophe fixed');
} else {
  console.log('Product: NO CHANGE - pattern not found');
}
