// Ora de fotbal (opțional), clasa pregătitoare: Echipamentul pentru ora de fotbal: tricou, șort, jambiere, apărători,
// încălțăminte sport, fără bijuterii; transportul echipamentului într-un rucsac și igiena lui. Profesor: Iepu.
import { FINAL, cu, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'opt0-fotbal-echipamentul', titlu: 'Echipamentul pentru ora de fotbal', icon: '👕', clasa: 0, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['0-ora-de-fotbal-echipamentul'] };
export const CAPITOLE = ['Pornim', 'Ce îmbrăcăm', 'Fără bijuterii', 'Rucsacul și curățenia', 'Regula'];

const HAINE = rand([['tricou', '👕', 'tricou'], ['sort', '🩳', 'șort'], ['sosete', '🧦', 'jambiere'], ['pantofi', '👟', 'încălțăminte sport']], 160, { m: 80 });
const BIJUTERII = rand([['ceas', '⌚', 'ceas'], ['inel', '💍', 'inel'], ['lant', '📿', 'lănțișor']], 150, { m: 80 });
const RUCSAC = rand([['rucsac', '🎒', 'rucsacul'], ['punga', '🛍️', 'punga pentru pantofi'], ['sticla', '🧴', 'sticla cu apă']], 160, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi ne pregătim pentru ora de fotbal. Vedem ce îmbrăcăm.', s: { obiecte: [{ k: 'minge', e: '⚽', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Pot juca fotbal cu hainele de la clasă?' },
  { c: 'B', poza: 'arata', t: 'Mai bine nu. La fotbal ne mișcăm mult. Avem nevoie de haine de sport.' },

  // Ce îmbrăcăm
  { cap: 1, c: 'B', poza: 'arata', t: 'Micul fotbalist poartă tricou, șort, jambiere și încălțăminte sport.', s: { obiecte: HAINE } },
  { c: 'B', poza: 'arata', t: 'Tricoul și șortul sunt ușoare. Ne putem mișca ușor în ele.', s: { obiecte: cu(HAINE, ['tricou', 'sort'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Jambierele sunt șosete lungi. Sub ele stau apărătorile. Ele ne apără picioarele.', s: { obiecte: [...cu(HAINE, 'sosete', { lumina: true }), { k: 'ap', w: 'apărătorile stau sub jambiere', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Ce poartă micul fotbalist?', var: ['tricou și șort', 'palton și fular', 'rochie de bal'], corect: 'tricou și șort', bine: 'Corect! Tricou și șort, ușoare.', rau: 'La fotbal purtăm tricou și șort.' }, s: { obiecte: cu(HAINE, ['tricou', 'sort'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Încălțămintea e de sport, pe măsura piciorului. Șireturile le legăm bine.', s: { obiecte: cu(HAINE, 'pantofi', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să leg bine șireturile?' },
  { c: 'B', poza: 'arata', t: 'Un șiret dezlegat te poate face să cazi. Dacă se dezleagă, te oprești și îl legi.' },
  { c: 'B', q: { text: 'Ți s-a dezlegat șiretul. Ce faci?', var: ['mă opresc și îl leg', 'alerg mai departe', 'îl las așa'], corect: 'mă opresc și îl leg', bine: 'Bravo! Așa nu cazi.', rau: 'Ne oprim și legăm șiretul, ca să nu cădem.' }, s: { obiecte: cu(HAINE, 'pantofi', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O echipă poartă o culoare, cealaltă altă culoare. Așa ne recunoaștem coechipierii.', s: { obiecte: rand([['a', '🟦', 'echipa albastră'], ['r', '🟥', 'echipa roșie']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Portarul are altă culoare decât toți ceilalți jucători.', s: { obiecte: [{ k: 'portar', e: '🧤', l: 'portarul', x: 312, y: 150, m: 110 }] } },

  // Fără bijuterii
  { cap: 2, c: 'B', poza: 'arata', t: 'La fotbal nu purtăm bijuterii: ceas, inel, cercei, lănțișor sau brățară.', s: { obiecte: BIJUTERII } },
  { c: 'B', poza: 'arata', t: 'Ne putem lovi în ele. Sau putem lovi un coleg. Le lăsăm acasă sau la profesor.', s: { obiecte: [...BIJUTERII, { k: 'x', w: '🚫 nu la fotbal', box: true, bg: '#fecaca', m: 24, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Ai un inel pe deget. Ce faci înainte de fotbal?', var: ['îl scot și îl las acasă', 'îl țin pe deget', 'îl pun în gură'], corect: 'îl scot și îl las acasă', bine: 'Corect! La fotbal mergem fără bijuterii.', rau: 'Bijuteriile le scoatem. Ne putem lovi în ele.' }, s: { obiecte: cu(BIJUTERII, 'inel', { lumina: true }) } },

  // Rucsacul și curățenia
  { cap: 3, c: 'B', poza: 'arata', t: 'Echipamentul îl aducem în rucsac. Pantofii stau într-o pungă separată.', s: { obiecte: RUCSAC } },
  { c: 'B', poza: 'arata', t: 'După oră, tricoul e transpirat. Îl punem în pungă și acasă îl dăm la spălat.', s: { obiecte: randCuv([['1', '1. mă schimb'], ['2', '2. pun în pungă'], ['3', '3. acasă, la spălat']], 160) } },
  { c: 'B', poza: 'arata', t: 'Pantofii îi lăsăm să se aerisească. Echipamentul nostru nu îl împrumutăm.' },
  { c: 'B', q: { text: 'Ce facem cu tricoul transpirat?', var: ['îl dăm la spălat', 'îl purtăm iar mâine', 'îl ascundem sub pat'], corect: 'îl dăm la spălat', bine: 'Bravo! Echipamentul curat e sănătos.', rau: 'Tricoul transpirat se spală înainte să-l purtăm iar.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne pregătim pentru fotbal!', s: { obiecte: [], card: { titlu: '⭐ Echipamentul de fotbal', randuri: ['Tricou, șort, jambiere, apărători', 'Încălțăminte sport, șireturi legate', 'Fără bijuterii', 'Pantofii în pungă separată', 'După oră, echipamentul la spălat'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'La fotbal: tricou, șort, jambiere, apărători și încălțăminte sport. Fără bijuterii. După oră, echipamentul se spală.' });
  return [
    e('👕 La fotbal purtăm tricou și...', 'șort', ['palton', 'fular']),
    e('🧦 Sub jambiere stau...', 'apărătorile', ['bomboanele', 'creioanele']),
    e('👟 Șireturile le legăm...', 'bine', ['deloc', 'la spate']),
    e('⌚ Ceasul la fotbal...', 'îl lăsăm acasă', ['îl purtăm', 'îl aruncăm']),
    e('🛍️ Pantofii stau în rucsac într-o...', 'pungă separată', ['farfurie', 'cutie de suc']),
    e('🧤 Portarul poartă o culoare...', 'diferită', ['la fel ca toți', 'invizibilă']),
  ];
}
