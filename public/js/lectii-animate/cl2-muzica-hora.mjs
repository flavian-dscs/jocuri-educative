// Muzică și mișcare, clasa a II-a: Hora și dansul popular: cercul horei, pași mici spre dreapta, intrăm spre mijloc și ieșim;
// Hora Unirii (versuri de Vasile Alecsandri, 1856; doar primul vers), strigăturile (una originală), sârba. Profesor: Noti.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-hora', titlu: 'Hora și dansul popular', icon: '⭕', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['2-muzica-hora-dans-popular'] };
export const CAPITOLE = ['Pornim', 'Cercul horei', 'Pașii horei', 'Hora Unirii', 'Regula'];

const CERC = [{ k: 'cerc', e: '⭕', x: 312, y: 170, m: 200 }, { k: 'copii', e: '🧑‍🤝‍🧑', x: 312, y: 170, m: 70 }];
const vers = (k, w, y = 300, bg = '#fde68a') => ({ k, w, box: true, bg, m: 28, x: 312, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi intrăm în horă, cel mai cunoscut dans popular românesc!', s: { obiecte: CERC } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hora se joacă în cerc. Ne prindem de mâini, cu fața spre mijlocul cercului, și pornim toți în același timp.', s: { obiecte: CERC.map((o) => ({ ...o, lumina: true })) } },
  { c: 'B', poza: 'arata', t: 'În horă nu e nimeni primul și nimeni ultimul. Cercul se deschide pentru oricine vrea să intre, mic sau mare.' },
  { c: 'B', q: { text: 'Cum ne așezăm la horă?', var: ['în cerc, de mâini', 'în coloană', 'fiecare singur'], corect: 'în cerc, de mâini', bine: 'Corect! În cerc, ținându-ne de mâini.', rau: 'La horă stăm în cerc și ne ținem de mâini.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pășim spre dreapta: un pas cu piciorul drept, apoi alăturăm piciorul stâng. Facem pași mici și egali, pe bătaia muzicii.', s: { obiecte: coloanaCuv([['p1', '➡️  pas cu dreptul'], ['p2', '👣  alăturăm stângul']], 140, { m: 30 }, 100) } },
  { c: 'B', poza: 'arata', t: 'La multe hore, din când în când, intrăm toți spre mijlocul cercului cu mâinile sus, apoi ieșim înapoi. Cercul se strânge și se lărgește, ca o floare.', s: { obiecte: [...CERC, { k: 'maini', e: '🙌', x: 312, y: 340, m: 60 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dacă un copil merge mai repede decât ceilalți, ce se întâmplă?' },
  { c: 'B', poza: 'arata', t: 'Cercul se strâmbă sau chiar se rupe. De aceea ascultăm muzica și ne potrivim pașii cu ai vecinilor.' },
  { c: 'B', q: { text: 'Încotro pășim la horă?', var: ['spre dreapta', 'de-a-ndărătelea', 'în sus'], corect: 'spre dreapta', bine: 'Bravo! Spre dreapta, toți odată.', rau: 'La horă pășim spre dreapta: pas cu dreptul, alăturăm stângul.' } },
  { c: 'B', q: { text: 'De ce ne potrivim pașii cu ai vecinilor?', var: ['să nu se rupă cercul', 'să ajungem primii', 'să ne oprim'], corect: 'să nu se rupă cercul', bine: 'Corect! Pașii la fel ne țin împreună.', rau: 'Ne potrivim pașii ca să nu se rupă cercul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cea mai cunoscută horă este Hora Unirii. Versurile ei le-a scris poetul Vasile Alecsandri, acum mai bine de o sută cincizeci de ani.', s: { obiecte: [{ k: 'steag', e: '🇷🇴', x: 312, y: 140, m: 110 }, vers('v1', 'Hora Unirii', 290, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'Primul vers sună așa: Hai să dăm mână cu mână, cei cu inima română. O cântăm și o jucăm pe douăzeci și patru ianuarie, de Ziua Unirii.', s: { obiecte: [{ k: 'steag', e: '🇷🇴', x: 312, y: 110, m: 90 }, vers('v1', 'Hai să dăm mână cu mână,', 240), vers('v2', 'cei cu inima română', 310)] } },
  { c: 'B', q: { text: 'Cine a scris versurile Horei Unirii?', var: ['Vasile Alecsandri', 'Ion Creangă', 'Mihai Eminescu'], corect: 'Vasile Alecsandri', bine: 'Corect! Poetul Vasile Alecsandri.', rau: 'Versurile Horei Unirii le-a scris Vasile Alecsandri.' } },
  { c: 'B', poza: 'bucuros', t: 'În horă se strigă și versuri scurte și vesele, numite strigături. Uite una nouă, inventată de mine: Hai la horă, mic și mare, că e loc pentru oricare!', s: { obiecte: [...CERC.map((o) => ({ ...o, y: 130, m: o.k === 'cerc' ? 150 : 55 })), vers('v1', 'Hai la horă, mic și mare,', 270), vers('v2', 'că e loc pentru oricare!', 335)] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să inventez și eu o strigătură?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Pe lângă horă mai sunt și alte dansuri populare. Sârba, de exemplu, e mai repede, iar la sârbă ne prindem adesea de umeri.' },
  { c: 'B', q: { text: 'Cum se numesc versurile vesele strigate în timpul horei?', var: ['strigături', 'colinde', 'numărători'], corect: 'strigături', bine: 'Bravo! Strigăturile înveselesc hora.', rau: 'Versurile vesele strigate în horă se numesc strigături.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: hora se joacă în cerc, de mâini, cu pași mici spre dreapta. Hora Unirii are versuri de Vasile Alecsandri.', s: { obiecte: [], card: { titlu: '⭐ Hora', randuri: ['În cerc, ținându-ne de mâini', 'Pași mici și egali, spre dreapta', 'Hora Unirii: versuri de Vasile Alecsandri', 'Strigăturile: versuri vesele, strigate'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Hora se joacă în cerc, de mâini, cu pași spre dreapta. Hora Unirii are versuri de Vasile Alecsandri, iar în horă se strigă strigături.' });
  return [
    e('⭕ Hora se joacă...', 'Cum se joacă hora?', 'în cerc', ['în coloană', 'pe scaune']),
    e('La horă pășim spre...', null, 'dreapta', ['înapoi', 'în sus']),
    e('Hai să dăm mână cu mână... Din ce cântec e?', null, 'Hora Unirii', ['Steaua sus răsare', 'Melc, melc']),
    e('Versurile Horei Unirii le-a scris...', null, 'Vasile Alecsandri', ['Ion Creangă', 'Mihai Eminescu']),
    e('Ziua Unirii, când jucăm Hora Unirii, e în luna...', null, 'ianuarie', ['iulie', 'august']),
    e('Versurile vesele strigate în horă se numesc...', null, 'strigături', ['colinde', 'ghicitori']),
  ];
}
