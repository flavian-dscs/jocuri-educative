// Ora de fotbal (opțional), clasa pregătitoare: Conducerea mingii: mergem și alergăm cu mingea împingând-o cu atingeri
// mici, mingea rămâne aproape de picior, privim și în jur, încet la început, apoi printre jaloane și cu schimbare de
// direcție; cu ambele picioare, fără mâini. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt0-fotbal-conducerea-mingii', titlu: 'Conducerea mingii', icon: '⚽', clasa: 0, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['0-ora-de-fotbal-conducerea-mingii'] };
export const CAPITOLE = ['Pornim', 'Atingeri mici', 'Privim în jur', 'Printre jaloane', 'Regula'];

const ATINGERI = coloanaCuv([['1', '1. împing mingea ușor'], ['2', '2. merg după ea'], ['3', '3. o ating iar, ușor']], 100, {}, 75);
const APROAPE = rand([['aproape', '🦶⚽', 'aproape: e a mea'], ['departe', '🦶   ⚽', 'departe: o pot pierde']], 160, { m: 70 });
const JALOANE = [
  ...[0, 1, 2, 3].map((i) => ({ k: `j${i}`, e: '🔺', m: 46, x: 150 + i * 110, y: 200 })),
  { k: 'copil', e: '🏃', m: 56, x: 60, y: 160 },
  { k: 'minge', e: '⚽', m: 30, x: 95, y: 205 },
  { k: 'drum', w: '〰 mingea ocolește jaloanele', c: '#ffffff', m: 20, x: 312, y: 300 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm să mergem și să alergăm cu mingea la picior.', s: { obiecte: rand([['fuga', '🏃'], ['minge', '⚽']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Asta se numește conducerea mingii. Mingea merge cu noi, ca un cățel cuminte.' },

  // Atingeri mici
  { cap: 1, c: 'B', poza: 'arata', t: 'Împingem mingea ușor, cu piciorul. Nu o lovim tare.', s: { obiecte: cu(ATINGERI, '1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mergem după minge și o atingem iar, ușor. Așa, pas cu pas.', s: { obiecte: cu(ATINGERI, ['2', '3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mingea stă aproape de picior. Dacă fuge departe, o putem pierde.', s: { obiecte: APROAPE } },
  { c: 'B', q: { text: 'Cum atingem mingea când o conducem?', var: ['ușor, cu atingeri mici', 'foarte tare, departe', 'cu mâna'], corect: 'ușor, cu atingeri mici', bine: 'Corect! Atingeri mici, mingea aproape.', rau: 'O conducem cu atingeri mici și ușoare.' }, s: { obiecte: cu(APROAPE, 'aproape', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mâinile nu ating mingea. Brațele ne ajută să stăm în echilibru.' },
  { c: 'B', poza: 'arata', t: 'La început mergem încet. Când reușim, mergem mai repede.' },
  { c: 'B', q: { text: 'Unde stă mingea când o conduci?', var: ['aproape de picior', 'foarte departe', 'în brațe'], corect: 'aproape de picior', bine: 'Bravo! Aproape, ca să rămână a ta.', rau: 'Mingea stă aproape de picior.' }, s: { obiecte: APROAPE } },

  // Privim în jur
  { cap: 2, c: 'B', poza: 'arata', t: 'Ne uităm la minge, dar ridicăm și capul. Vedem colegii și jaloanele.', s: { obiecte: rand([['minge', '⚽', 'mingea'], ['ochi', '👀', 'și în jur']], 160, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce să mă uit în jur? Mingea e jos.' },
  { c: 'B', poza: 'arata', t: 'Ca să nu te ciocnești de cineva. Și ca să vezi cui poți da pasă.' },
  { c: 'B', q: { text: 'De ce ridicăm capul când conducem mingea?', var: ['ca să vedem în jur', 'ca să numărăm norii', 'ca să ne doară gâtul'], corect: 'ca să vedem în jur', bine: 'Corect! Vedem colegii și nu ne ciocnim.', rau: 'Ridicăm capul ca să vedem colegii și să nu ne ciocnim.' } },

  // Printre jaloane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum conducem mingea printre jaloane. Ocolim fiecare jalon.', s: { obiecte: JALOANE } },
  { c: 'B', poza: 'arata', t: 'Lângă jalon mergem mai încet și întoarcem mingea. Apoi mergem mai departe.', s: { obiecte: cu(JALOANE, 'drum', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Folosim ambele picioare: și dreptul, și stângul.' },
  { c: 'B', q: { text: 'Te apropii de un jalon. Ce faci?', var: ['merg mai încet și îl ocolesc', 'lovesc jalonul', 'las mingea acolo'], corect: 'merg mai încet și îl ocolesc', bine: 'Bravo! Așa nu pierzi mingea.', rau: 'Lângă jalon mergem mai încet și îl ocolim cu mingea.' }, s: { obiecte: JALOANE } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum conducem mingea!', s: { obiecte: [], card: { titlu: '⭐ Conducerea mingii', randuri: ['Împing mingea ușor', 'Mingea aproape de picior', 'Ridic capul și privesc în jur', 'Încet la început, apoi mai repede', 'Cu ambele picioare, fără mâini'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Conducem mingea cu atingeri mici, aproape de picior. Ridicăm capul și privim în jur. Ocolim jaloanele.' });
  return [
    e('⚽ Mingea o conducem cu...', 'piciorul', ['mâna', 'capul']),
    e('Atingerile sunt...', 'mici și ușoare', ['mari și tari', 'cu pumnul']),
    e('👀 Ridicăm capul ca să vedem...', 'colegii', ['stelele', 'tavanul']),
    e('🔺 Jaloanele le...', 'ocolim', ['lovim', 'luăm acasă']),
    e('La început conducem mingea...', 'încet', ['cât mai tare', 'cu ochii închiși']),
    e('Mingea stă aproape de...', 'picior', ['poartă', 'profesor']),
  ];
}
