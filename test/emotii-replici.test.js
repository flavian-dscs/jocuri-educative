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
  // cerut de Flavian: personajul are trăiri la fiecare replică (nu mai rămâne cu poza nemișcată la explicații)
  assert.strictEqual(emotieDin('arata', 'Așa este! Iată litera B: b mare și b mic.'), 'bravo');
  assert.strictEqual(emotieDin('arata', 'Atenție să nu îl încurci pe b cu d!'), 'ganditor');
  assert.strictEqual(emotieDin('arata', 'Ține minte cele patru grupuri cu litera h.'), 'ganditor');
  for (const t of ['Liliacul are un truc minunat.', 'Supermarketul e aproape.']) {
    assert.ok(['curios', 'fericit'].includes(emotieDin('arata', t)));
    assert.strictEqual(emotieDin('arata', t), emotieDin('arata', t)); // aceeași replică, aceeași emoție
  }
  assert.strictEqual(emotieDin('arata', 'Și literele rare au și ele locul lor!'), 'fericit');
  // tristețea nu vine din text
  assert.notStrictEqual(emotieDin('arata', 'Dacă ai greșit, spui: Eu am greșit și repar.'), 'trist');
});
