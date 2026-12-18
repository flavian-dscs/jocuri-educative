// Dezvoltare personală, clasa pregătitoare: Cuvintele politicoase și purtarea frumoasă cu colegii (Da / Nu). Profesor: Inimi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-cuvinte-politicoase', titlu: 'Purtarea frumoasă cu colegii: Da sau Nu?', icon: '🤝', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-cuvinte-politicoase'] };
export const CAPITOLE = ['Pornim', 'Da sau Nu?', 'Ne ajutăm', 'Regula'];

const DANU = rand([['da', '✅', 'DA'], ['nu', '❌', 'NU']], 300, { m: 70 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi ne jucăm „Da sau Nu”. Eu spun ce face un copil, iar tu spui dacă e frumos: da sau nu.', s: { obiecte: DANU } },
  { cap: 1, c: 'B', q: { text: 'Un copil spune „te rog” când cere ceva. E frumos?', var: ['Da', 'Nu'], corect: 'Da', bine: 'Da! „Te rog” e un cuvânt politicos.', rau: 'E frumos! „Te rog” e cuvânt politicos.' }, s: { obiecte: [{ k: 'd', e: '🙏', x: 312, y: 140, m: 120 }, ...DANU] } },
  { c: 'B', q: { text: 'Un copil îl împinge pe coleg la ușă. E frumos?', var: ['Nu', 'Da'], corect: 'Nu', bine: 'Corect, nu! Așteptăm la rând, nu împingem.', rau: 'Nu e frumos! Nu împingem, așteptăm la rând.' }, s: { obiecte: [{ k: 'd', e: '🚪', x: 312, y: 140, m: 120 }, ...DANU] } },
  { c: 'B', q: { text: 'Un copil îl întrerupe mereu pe cel care vorbește. E frumos?', var: ['Nu', 'Da'], corect: 'Nu', bine: 'Așa e! Îl lăsăm să termine.', rau: 'Nu e frumos să întrerupem. Așteptăm să termine.' }, s: { obiecte: [{ k: 'd', e: '🗣️', x: 312, y: 140, m: 120 }, ...DANU] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Colegii buni se ajută: îi împrumută o carioca celui care nu are, îl ridică pe cel care a căzut și spun mulțumesc.', s: { obiecte: rand([['carioca', '🖍️', 'împrumut'], ['ajut', '🤝', 'ajut'], ['multumesc', '💛', 'mulțumesc']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Ieri colega mea mi-a dat guma ei, iar eu i-am spus mulțumesc!' },
  { c: 'B', q: { text: 'Colegul a scăpat creioanele pe jos. Ce faci?', var: ['îl ajut să le strângă', 'râd de el', 'calc pe ele'], corect: 'îl ajut să le strângă', bine: 'Bravo! Așa face un coleg bun.', rau: 'Un coleg bun îl ajută să le strângă.' }, s: { obiecte: [{ k: 'd', e: '✏️', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: vorbim frumos, nu lovim, nu împingem și ne ajutăm unii pe alții.', s: { obiecte: [], card: { titlu: '⭐ Purtarea frumoasă', randuri: ['Te rog, mulțumesc, iartă-mă', 'Nu lovim, nu împingem', 'Ne ajutăm'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Frumos: te rog, mulțumesc, ajutor. Urât: lovit, împins, întrerupt.' });
  return [
    e('Să lovești un coleg e frumos?', null, 'Nu', ['Da']),
    e('Să spui „mulțumesc” e frumos?', null, 'Da', ['Nu']),
    e('Colegul n-are carioca. Tu...', null, 'îi împrumut a mea', ['mă ascund', 'râd']),
    e('La ușă e coadă. Eu...', null, 'aștept rândul', ['împing', 'trec în față']),
    e('Am călcat pe un coleg din greșeală. Spun...', null, 'Iartă-mă!', ['Nimic.', 'Bine-ți face!']),
  ];
}
