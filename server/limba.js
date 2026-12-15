'use strict';
// Mici reguli de gramatică românească folosite în texte generate.
const BAIETI_IN_A = new Set(['luca', 'toma', 'mihnea', 'mircea', 'horea', 'costea', 'sava', 'nicola']);

/** „Al cui”: Simona (F) → „Simonei”, Bianca → „Biancăi”, Andreea → „Andreei”, Andrei → „lui Andrei”. */
function alCui(nume, gen) {
  nume = String(nume || '').trim();
  if (!nume) return '';
  const parti = nume.split(/(\s+|-)/);
  const ult = parti[parti.length - 1];
  const mic = ult.toLowerCase();
  const fata = gen ? gen === 'F' : /a$/.test(mic) && !BAIETI_IN_A.has(mic);
  if (!fata || !/a$/i.test(ult)) return `lui ${nume}`;
  if (/[cg]a$/i.test(ult)) parti[parti.length - 1] = ult.slice(0, -1) + 'ăi';
  else if (/ea$/i.test(ult)) parti[parti.length - 1] = ult.slice(0, -1) + 'i';
  else parti[parti.length - 1] = ult.slice(0, -1) + 'ei';
  return parti.join('');
}

module.exports = { alCui };
