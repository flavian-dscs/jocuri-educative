// Emoția personajului din lecțiile animate: din poză, iar la „arata” din replică (bucurie la început, întrebare la final).
const { test } = require('node:test');
const assert = require('node:assert');

test('emoția se alege din poză sau din replică', async () => {
  const { emotieDin } = await import('../public/js/emotii-replici.mjs');
  assert.strictEqual(emotieDin('saluta', 'Salut, {nume}!'), 'salut');
  assert.strictEqual(emotieDin('gandeste', 'Magie? Cum adică?'), 'ganditor');
  assert.strictEqual(emotieDin('bucuros', 'Așa e!'), 'bravo');
  assert.strictEqual(emotieDin('arata', 'Bravo! Acum mergem mai departe.'), 'fericit');
  assert.strictEqual(emotieDin('arata', 'Foarte bine spus, {nume}!'), 'fericit');
  assert.strictEqual(emotieDin('arata', 'Câte pagini mai are de citit?'), 'curios');
  assert.strictEqual(emotieDin('arata', 'Îmi dai pâinea, te rog?”'), 'curios');
  // fără emoție: explicațiile, chiar dacă au „minunat” sau „perfect” la mijloc, și tristețea din text
  assert.strictEqual(emotieDin('arata', 'Liliacul are un truc minunat.'), null);
  assert.strictEqual(emotieDin('arata', 'Nici ei nu sunt perfect la fel.'), null);
  assert.strictEqual(emotieDin('arata', 'Dacă ai greșit, spui: Eu am greșit și repar.'), null);
  assert.strictEqual(emotieDin('arata', 'Supermarketul e aproape.'), null);
});
