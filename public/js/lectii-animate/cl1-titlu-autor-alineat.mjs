// Comunicare în limba română, clasa I: Textul – titlul (ne spune despre ce este textul), autorul (cine l-a scris),
// alineatul (rândul care începe mai la dreapta; fiecare alineat aduce ceva nou). Text original: „Ghiocelul grăbit”,
// de Bipo. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl1-titlu-autor-alineat', titlu: 'Textul: titlul, autorul și alineatele', icon: '📄', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-titlu-autor-alineat'] };
export const CAPITOLE = ['Pornim', 'Titlul', 'Autorul', 'Alineatul', 'Regula'];

const ALINEATE = [
  'Era încă iarnă. Un ghiocel mic și-a scos capul din zăpadă.',
  'Soarele l-a văzut și l-a încălzit cu razele lui.',
  'A doua zi, lângă el au răsărit încă trei ghiocei.',
];
// textul întreg: titlul, autorul, apoi cele trei alineate, fiecare pe cartonașul lui
const TEXT = [
  { k: 'titlu', w: 'Ghiocelul grăbit', x: 312, y: 50, m: 32, c: '#fde68a' },
  { k: 'autor', w: 'de Bipo', x: 312, y: 100, m: 20, c: '#e2e8f0' },
  ...ALINEATE.map((w, i) => ({ k: `a${i}`, w, box: true, m: 17, x: 312, y: 170 + i * 75 })),
];
// același text, desenat cu linii: primul rând al fiecărui alineat începe mai la dreapta
const LINIE = '▬▬▬▬▬▬▬▬▬▬▬▬▬▬';
const SCHEMA = [
  { k: 'titlu', w: 'Ghiocelul grăbit', x: 312, y: 50, m: 32, c: '#fde68a' },
  { k: 'autor', w: 'de Bipo', x: 312, y: 100, m: 20, c: '#e2e8f0' },
  ...[0, 1, 2].flatMap((i) => [
    { k: `s${i}a`, w: LINIE.slice(2), x: 340, y: 160 + i * 85, m: 18, c: '#e2e8f0' },
    { k: `s${i}b`, w: LINIE, x: 312, y: 192 + i * 85, m: 18, c: '#e2e8f0' },
  ]),
];
const INCEPUTURI = ['s0a', 's1a', 's2a'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi îți citesc un text scris chiar de mine și aflăm din ce părți este făcut un text.' },
  { c: 'B', poza: 'arata', t: 'Ghiocelul grăbit, de Bipo. Era încă iarnă. Un ghiocel mic și-a scos capul din zăpadă. Soarele l-a văzut și l-a încălzit cu razele lui. A doua zi, lângă el au răsărit încă trei ghiocei.', s: { obiecte: TEXT } },
  { c: 'C', poza: 'bucuros', t: 'Ce frumos! Ghiocelul nu a mai fost singur.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul lucru pe care îl citim este titlul. Stă sus, la mijloc, și e scris mai mare. Titlul ne spune despre ce sau despre cine este textul.', s: { obiecte: cu(TEXT, 'titlu', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este titlul textului?', rostit: null, var: ['Ghiocelul grăbit', 'Era încă iarnă', 'de Bipo'], corect: 'Ghiocelul grăbit', bine: 'Bravo! Titlul stă sus, la mijloc: Ghiocelul grăbit.', rau: 'Titlul este scris sus, mai mare: Ghiocelul grăbit.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Sub titlu, sau uneori la sfârșitul textului, găsim numele autorului. Autorul este cel care a scris textul. Aici, autorul sunt eu, Bipo!', s: { obiecte: cu(TEXT, 'autor', { lumina: true, c: '#fde68a' }) } },
  { c: 'B', q: { text: 'Cine este autorul textului?', rostit: null, var: ['Bipo', 'ghiocelul', 'soarele'], corect: 'Bipo', bine: 'Corect! Bipo a scris textul, deci Bipo este autorul.', rau: 'Autorul e cel care a scris textul. Numele lui stă sub titlu: Bipo.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum privește rândurile. Unele încep mai la dreapta: la început rămâne un mic loc liber. Acolo începe un alineat.', s: { obiecte: cu(SCHEMA, INCEPUTURI, { lumina: true, c: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare alineat ne spune ceva nou. Primul: ghiocelul iese din zăpadă. Al doilea: soarele îl încălzește. Al treilea: apar alți ghiocei.', s: { obiecte: cu(TEXT, ['a0', 'a1', 'a2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci textul are trei alineate!' },
  { c: 'B', q: { text: 'Cum recunoaștem începutul unui alineat?', rostit: null, var: ['începe mai la dreapta', 'are un desen', 'e scris mai mare'], corect: 'începe mai la dreapta', bine: 'Bravo! Primul rând al alineatului începe mai la dreapta.', rau: 'Alineatul începe cu un rând mai la dreapta decât celelalte.' }, s: { obiecte: SCHEMA } },
  { c: 'B', q: { text: 'Ce ne spune al doilea alineat?', rostit: null, var: ['soarele îl încălzește', 'e iarnă', 'apar alți ghiocei'], corect: 'soarele îl încălzește', bine: 'Perfect! Al doilea alineat este despre soare.', rau: 'Al doilea alineat spune: Soarele l-a văzut și l-a încălzit.' }, s: { obiecte: cu(TEXT, 'a1', { lumina: true }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: titlul stă sus, autorul este cel care a scris textul, iar fiecare alineat începe mai la dreapta și aduce ceva nou.', s: { obiecte: [], card: { titlu: '⭐ Părțile textului', randuri: ['Titlul: sus, la mijloc – despre ce e textul', 'Autorul: cine a scris textul', 'Alineatul: începe mai la dreapta, aduce ceva nou'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Titlul e sus, autorul a scris textul, alineatul începe mai la dreapta.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numește cel care a scris un text?', null, 'autor', ['titlu', 'alineat']),
    e('Unde găsim de obicei titlul?', null, 'sus, la mijloc', ['jos, la sfârșit', 'în mijlocul textului']),
    e('„Pisica somnoroasă”, de Ilinca Mărgean. Care este titlul?', 'Textul Pisica somnoroasă, de Ilinca Mărgean. Care este titlul?', 'Pisica somnoroasă', ['Ilinca Mărgean', 'pisica']),
    e('„Pisica somnoroasă”, de Ilinca Mărgean. Cine este autorul?', 'Textul Pisica somnoroasă, de Ilinca Mărgean. Cine este autorul?', 'Ilinca Mărgean', ['Pisica somnoroasă', 'pisica']),
    e('Ce aduce fiecare alineat?', null, 'ceva nou', ['un desen', 'un titlu']),
    e('Un text are patru rânduri care încep mai la dreapta. Câte alineate are?', null, 'patru', ['unul', 'două']),
  ];
}
