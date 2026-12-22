// Emoțiile animate ale personajelor: lista din emotii.json trebuie să arate doar spre fișiere care există,
// cu stări și personaje cunoscute (altfel lecțiile ar cere imagini lipsă).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const DOSAR = path.join(__dirname, '..', 'public/img/mascote/emotii');
const STARI = ['salut', 'ganditor', 'fericit', 'curios', 'bravo', 'trist', 'doarme', 'repaus'];

test('emotii.json: doar personaje și stări cunoscute, cu fișierele lor', () => {
  const lista = JSON.parse(fs.readFileSync(path.join(DOSAR, 'emotii.json'), 'utf8'));
  const mascote = fs.readdirSync(path.join(DOSAR, '..')).map((f) => f.match(/^([a-z]+)-192\.webp$/)?.[1]).filter(Boolean);
  const personaje = new Set([...mascote, 'dede', 'ailra']);
  for (const [nume, stari] of Object.entries(lista)) {
    assert.ok(personaje.has(nume), `personaj necunoscut: ${nume}`);
    for (const s of stari) {
      assert.ok(STARI.includes(s), `stare necunoscută: ${nume}-${s}`);
      assert.ok(fs.existsSync(path.join(DOSAR, `${nume}-${s}.webp`)), `lipsește ${nume}-${s}.webp`);
    }
  }
  for (const f of fs.readdirSync(DOSAR).filter((f) => f.endsWith('.webp'))) {
    const [, nume, s] = f.match(/^([a-z]+)-([a-z]+)\.webp$/) || [];
    assert.ok(lista[nume]?.includes(s), `${f} nu e trecut în emotii.json`);
  }
});

test('lecțiile folosesc doar stări care există', () => {
  // DIN_POZA și emotieDin stau în emotii-replici.mjs (fără DOM, ca să se poată testa)
  const src = fs.readFileSync(path.join(__dirname, '..', 'public/js/emotii-replici.mjs'), 'utf8');
  const dinPoza = src.match(/DIN_POZA = \{([^}]+)\}/)[1];
  for (const [, s] of dinPoza.matchAll(/:\s*'([a-z]+)'/g)) assert.ok(STARI.includes(s), s);
  for (const [, s] of src.matchAll(/return '([a-z]+)'/g)) assert.ok(STARI.includes(s), s);
});
