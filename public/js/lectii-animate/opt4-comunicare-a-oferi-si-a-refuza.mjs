// Opțional „Comunicare relațională”, clasa a IV-a: Poziția mea în societate; cum și când ofer?
// Rolul și misiunea voluntarului: a da; când și cum refuz? Dimensiunile a cere / a refuza / a primi / a oferi. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-comunicare-a-oferi-si-a-refuza', titlu: 'Când ofer și când refuz? Voluntarul', icon: '🎁', clasa: 4, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-comunicare-relationala-a-oferi-si-a-refuza'] };
export const CAPITOLE = ['Pornim', 'A oferi', 'Voluntarul', 'A refuza', 'Echilibrul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PATRU = [
  et('cere', '🙋 A CERE', 170, 100, '#e5e7eb', 28),
  et('primi', '🤲 A PRIMI', 454, 100, '#e5e7eb', 28),
  et('oferi', '🎁 A OFERI', 170, 230, '#bbf7d0', 28),
  et('refuza', '✋ A REFUZA', 454, 230, '#fecdd3', 28),
];
const OFER = rand([['timp', '⏰', 'timp'], ['ajutor', '🤝', 'ajutor'], ['vorbe', '💬', 'vorbe bune'], ['lucru', '📚', 'un lucru']], 150, { m: 80 });
const VOLUNTAR = rand([['pl', '🌳', 'plantăm'], ['st', '📦', 'strângem cărți'], ['cu', '🧹', 'curățăm'], ['ci', '📖', 'citim celor mici']], 150, { m: 80 });
const REFUZ = coloanaCuv([['mul', '1. Mulțumesc că te-ai gândit la mine.'], ['dec', '2. Declin: Azi nu pot să vin.'], ['afi', '3. Afirm: Am promis că o ajut pe bunica.']], 90, { m: 21, bg: '#bfdbfe' }, 85);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Fiecare dintre noi are un loc în societate: în familie, în clasă, în cartier. Din locul acesta putem oferi și putem refuza.', s: { obiecte: rand([['f', '🏠', 'familie'], ['c', '🏫', 'clasă'], ['k', '🏘️', 'cartier']], 150, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că e bine să spui mereu da.' },
  { c: 'B', poza: 'arata', t: 'Nu chiar. O relație sănătoasă are patru dimensiuni: a cere, a primi, a oferi și a refuza. Când sunt în echilibru, ne simțim bine și noi, și ceilalți.', s: { obiecte: PATRU } },
  { cap: 1, c: 'B', poza: 'arata', t: 'A oferi înseamnă să dau ceva din ce am: timp, ajutor, vorbe bune sau un lucru. Ofer de bunăvoie, fără să aștept ceva în schimb.', s: { obiecte: OFER } },
  { c: 'B', poza: 'arata', t: 'Când ofer? Când văd că cineva are nevoie și când pot. Întâi întreb: Te pot ajuta? Uneori, celălalt vrea să se descurce singur, iar asta trebuie respectat.', s: { obiecte: cu(PATRU, 'oferi', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg duce greu o cutie cu cărți. Cum îi oferi ajutor?', var: ['Te pot ajuta s-o duci?', 'I-o iau din mâini, fără să întreb.', 'Trec pe lângă el.'], corect: 'Te pot ajuta s-o duci?', bine: 'Corect! Întrebi întâi, apoi ajuți.', rau: 'Ajutorul se oferă, nu se impune. Întrebăm: Te pot ajuta?' }, s: { obiecte: OFER } },
  { c: 'B', poza: 'arata', t: 'Ofer doar ce este al meu și doar ce pot da fără să mă pun în pericol. Nu dau lucrurile familiei fără voie și nu dau bani sau date personale pe internet.', s: { obiecte: [et('o1', '✅ ce e al meu, de bunăvoie', 312, 110, '#bbf7d0', 24), et('o2', '🚫 lucrurile familiei, fără voie', 312, 200, '#fecdd3', 22), et('o3', '🚫 bani sau date personale pe internet', 312, 280, '#fecdd3', 22)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Unii oameni oferă din timpul și munca lor pentru comunitate, fără plată. Ei se numesc voluntari. Misiunea voluntarului este să dea.', s: { obiecte: [{ k: 'vol', e: '🙋', l: 'voluntarul', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Voluntarii plantează copaci, strâng cărți și haine pentru cei care au nevoie, fac curățenie în parcuri sau citesc povești copiilor mai mici.', s: { obiecte: VOLUNTAR } },
  { c: 'C', poza: 'gandeste', t: 'Și copiii pot fi voluntari?' },
  { c: 'B', poza: 'arata', t: 'Da, împreună cu adulții. Poți strânge cu clasa jucării pentru o grădiniță, poți ajuta la curățenia curții școlii sau poți citi colegilor mai mici. Întâi vorbești cu părinții și cu învățătoarea.', s: { obiecte: VOLUNTAR } },
  { c: 'B', q: { text: 'Ce face un voluntar?', var: ['ajută comunitatea fără plată', 'lucrează doar pentru bani', 'stă și privește'], corect: 'ajută comunitatea fără plată', bine: 'Bravo! Voluntarul dă din timpul și din munca lui, fără plată.', rau: 'Voluntarul nu cere bani și nu doar privește. El ajută comunitatea fără plată.' }, s: { obiecte: VOLUNTAR } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori, cel mai bun răspuns este nu. Refuz când mi se cere ceva periculos, ceva care rănește pe cineva, ceva ce nu e corect, sau când pur și simplu nu pot.', s: { obiecte: cu(PATRU, 'refuza', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Refuz politicos, în trei pași. Mulțumesc: Mulțumesc că te-ai gândit la mine. Declin: Azi nu pot să vin. Afirm: Am promis că o ajut pe bunica.', s: { obiecte: REFUZ } },
  { c: 'B', q: { text: 'Un coleg îți cere tema ca s-o copieze. Ce faci?', var: ['refuz politicos și mă ofer să-i explic', 'îi dau tema', 'râd de el'], corect: 'refuz politicos și mă ofer să-i explic', bine: 'Perfect! Refuzi ce nu e corect, dar oferi un ajutor adevărat.', rau: 'Copiatul nu-l ajută să învețe. Refuz politicos și mă ofer să-i explic.' }, s: { obiecte: REFUZ } },
  { c: 'C', poza: 'gandeste', t: 'Dar mi-e teamă că, dacă refuz, se supără pe mine.' },
  { c: 'B', poza: 'arata', t: 'Se poate întâmpla. Dar un prieten adevărat îți acceptă și refuzul. Refuzi cererea, nu persoana. Poți spune: Nu pot face asta, dar rămânem prieteni.' },
  { c: 'B', poza: 'arata', t: 'Iar când cineva mă refuză pe mine, primesc refuzul fără supărare. E dreptul lui, la fel cum e și dreptul meu.' },
  { c: 'B', q: { text: 'Care este un refuz politicos?', var: ['Mulțumesc, dar azi nu pot. Am antrenament.', 'Nu, lasă-mă!', 'Poate... nu știu...'], corect: 'Mulțumesc, dar azi nu pot. Am antrenament.', bine: 'Minunat! Ai mulțumit, ai declinat și ai spus de ce.', rau: 'Nu, lasă-mă! sună dur, iar Poate... nu e un răspuns clar. Refuzul politicos are: mulțumesc, declin, afirm.' }, s: { obiecte: REFUZ } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Echilibrul înseamnă că nu doar dau și nici nu doar cer. Cine dă mereu obosește. Cine doar cere rămâne singur. Iar cine nu știe să refuze uită de el însuși.', s: { obiecte: PATRU } },
  { c: 'B', q: { text: 'Mara îi dă mereu colegei gustarea ei și nu spune niciodată nu. Ce dimensiune îi lipsește?', var: ['a refuza', 'a oferi', 'a da mai mult'], corect: 'a refuza', bine: 'Corect! Mara oferă mult, dar trebuie să învețe și să refuze.', rau: 'Mara oferă deja foarte mult. Îi lipsește a refuza.' }, s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'Activitate: alegeți în familie o faptă de voluntariat pe care o puteți face împreună. De exemplu, strângeți cărți sau jucării pe care nu le mai folosiți, pentru o bibliotecă sau pentru o grădiniță.', s: { obiecte: VOLUNTAR } },
  { c: 'C', poza: 'bucuros', t: 'Am o cutie cu cărți citite. Le duc, împreună cu mama, la biblioteca școlii!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: ofer din inimă, refuz politicos și păstrez echilibrul.', s: { obiecte: [], card: { titlu: '⭐ Ofer și refuz', randuri: ['🎁 Ofer de bunăvoie, dar întreb întâi', '🙋 Voluntarul dă timp și ajutor, fără plată', '✋ Refuz politicos: mulțumesc, declin, afirm', '⚖️ Echilibru: a cere, a primi, a oferi, a refuza'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Ofer de bunăvoie, întreb întâi. Voluntarul ajută fără plată. Refuz politicos: mulțumesc, declin, afirm.' });
  return [
    e('A oferi înseamnă să dau...', 'de bunăvoie', ['ca să primesc ceva', 'cu forța']),
    e('Înainte să ajut, întreb...', 'Te pot ajuta?', ['Cât îmi dai?', 'De ce n-ai făcut singur?']),
    e('Un voluntar lucrează...', 'fără plată', ['doar pentru bani', 'doar pentru premii']),
    e('Misiunea voluntarului este...', 'să dea', ['să ia', 'să privească']),
    e('Pașii unui refuz politicos sunt...', 'mulțumesc, declin, afirm', ['strig, plec, uit', 'da, da, da']),
    e('Când refuz, refuz...', 'cererea, nu persoana', ['persoana', 'prietenia']),
    e('Cineva îți cere să faci ceva periculos. Ce faci?', 'refuz', ['accept', 'mă gândesc o săptămână']),
    e('Cine spune mereu da și nu refuză niciodată...', 'uită de el însuși', ['e mereu fericit', 'nu obosește']),
    e('Pe internet nu ofer...', 'date personale', ['vorbe bune', 'zâmbete']),
  ];
}
