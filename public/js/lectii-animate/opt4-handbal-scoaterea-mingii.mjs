// Opțional Minihandbal, clasa a IV-a: scoaterea mingii din dribling prin atac din față, din lateral, din spate și
// din ținere echilibrată; închiderea culoarelor de pătrundere; predarea, preluarea și schimbul de oameni. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-handbal-scoaterea-mingii', titlu: 'Scoaterea mingii, culoarele și schimbul de oameni', icon: '🛡️', clasa: 4, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minihandbal-scoaterea-mingii-predare-preluare'] };
export const CAPITOLE = ['Pornim', 'Scoaterea mingii', 'Închiderea culoarelor', 'Predare și preluare', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['sc', '✋', 'scoaterea mingii'], ['cul', '🚧', 'culoarele închise'], ['sch', '🔁', 'schimbul de oameni']], 170, { m: 90 });
const SCOATERE = [
  ob('at', '🤾', 'atacantul driblează', 312, 170, 90),
  et('f', 'din față', 312, 60, '#bbf7d0', 20), et('l', 'din lateral', 110, 170, '#bbf7d0', 20), et('s', 'din spate', 312, 290, '#fde68a', 20),
  et('d', '✔ doar mingea, cu palma deschisă · ✖ nu lovesc brațul, nu smulg', 312, 350, '#fecaca', 17),
];
const TINERE = [
  ob('at', '🤾', 'atacantul ține mingea', 200, 170, 90),
  ob('ap', '✋', 'lovesc ușor mingea, cu palma deschisă', 450, 170, 90),
  et('n', 'echilibrat: nu mă arunc spre el, nu-mi pierd poziția', 312, 320, '#bfdbfe', 19),
];
const CULOARE = [
  { k: 'poarta', e: '🥅', x: 312, y: 360, m: 70 },
  ob('a1', '🛡️', '', 170, 250, 60), ob('a2', '🛡️', '', 312, 250, 60), ob('a3', '🛡️', '', 454, 250, 60),
  et('c1', 'culoar', 241, 250, '#fecaca', 16), et('c2', 'culoar', 383, 250, '#fecaca', 16),
  ob('at', '🤾', 'atacantul caută un culoar', 312, 90, 70),
];
const SCHIMB = [
  ob('A', '🛡️', 'apărătorul A', 160, 260, 70), ob('B', '🛡️', 'apărătorul B', 464, 260, 70),
  ob('at', '🏃', 'atacantul trece de la A spre B', 312, 120, 70),
  et('p', 'A: „Al tău!” – predă', 160, 340, '#bbf7d0', 19), et('r', 'B: „Al meu!” – preia', 464, 340, '#bbf7d0', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un apărător bun nu doar stă în calea atacantului. El poate scoate mingea, poate închide drumurile spre poartă și se înțelege cu colegii cine pe cine marchează. Azi învățăm aceste trei lucruri.', s: { obiecte: START } },

  // Scoaterea mingii
  { cap: 1, c: 'B', poza: 'arata', t: 'Scoaterea mingii din dribling: când mingea urcă de la podea, între sol și mâna atacantului, o lovim scurt, cu palma deschisă. Putem ataca din față, din lateral sau din spate, dar atingem doar mingea, nu brațul atacantului.', s: { obiecte: cu(SCOATERE, ['f', 'l', 's'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Din spate e cel mai greu: atingem mingea doar dacă ajungem la ea fără să împingem, să lovim sau să ne agățăm de atacant. Dacă nu putem ajunge curat la minge, nu încercăm.', s: { obiecte: cu(SCOATERE, ['s', 'd'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce scoatem mingea din dribling?', var: ['cu palma deschisă, doar mingea', 'cu pumnul, pe braț', 'trăgând atacantul de tricou'], corect: 'cu palma deschisă, doar mingea', bine: 'Corect! Atingem doar mingea, nu atacantul.', rau: 'Mingea o scoatem cu palma deschisă, fără să atingem brațul atacantului.' } },
  { c: 'B', poza: 'arata', t: 'Din ținere echilibrată: atacantul ține mingea în mână. Putem lovi ușor mingea cu palma deschisă, dar nu avem voie să o smulgem sau să o tragem din mâinile lui. Rămânem echilibrați: nu ne aruncăm spre el și nu ne pierdem poziția.', s: { obiecte: TINERE } },
  { c: 'B', q: { text: 'Atacantul ține mingea. Ce ai voie să faci?', var: ['să lovesc ușor mingea cu palma deschisă', 'să i-o smulg din mâini', 'să-l lovesc peste braț'], corect: 'să lovesc ușor mingea cu palma deschisă', bine: 'Bravo! Smulgerea și lovirea brațului sunt greșeli.', rau: 'Putem lovi doar mingea, cu palma deschisă. Nu o smulgem și nu lovim brațul.' } },

  // Închiderea culoarelor
  { cap: 2, c: 'B', poza: 'arata', t: 'Culoarul de pătrundere este spațiul liber dintre doi apărători, pe unde un atacant poate trece spre poartă. Atacanții caută mereu aceste culoare.', s: { obiecte: CULOARE } },
  { c: 'B', poza: 'arata', t: 'Ca să închidem un culoar, apărătorii se strâng spre locul pe unde vrea să treacă atacantul cu mingea. Ne mutăm cu pași de apărare, rămânem în poziție, iar umerii noștri aproape se ating. Atacantul găsește un zid.', s: { obiecte: cu(CULOARE, ['c1', 'c2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci ne apropiem unii de alții acolo unde e mingea, ca să nu rămână găuri!' },
  { c: 'B', q: { text: 'Ce este un culoar de pătrundere?', var: ['spațiul liber dintre doi apărători', 'linia de centru', 'banca de rezerve'], corect: 'spațiul liber dintre doi apărători', bine: 'Corect! Pe acolo vrea să treacă atacantul.', rau: 'Culoarul de pătrundere e spațiul liber dintre doi apărători.' } },
  { c: 'B', q: { text: 'Cum închidem un culoar?', var: ['ne strângem spre locul unde e atacantul cu mingea', 'ne depărtăm unul de altul', 'ne așezăm jos'], corect: 'ne strângem spre locul unde e atacantul cu mingea', bine: 'Bravo! Așa atacantul găsește un zid.', rau: 'Apărătorii se strâng spre atacantul cu mingea, ca să nu rămână spațiu liber.' } },

  // Predare și preluare
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori un atacant aleargă dintr-o parte în alta. Apărătorul A îl marchează până la granița zonei lui. Acolo îl predă: strigă „Al tău!”. Apărătorul B îl preia: strigă „Al meu!” și îl marchează mai departe.', s: { obiecte: SCHIMB } },
  { c: 'B', poza: 'arata', t: 'Schimbul de oameni: când doi atacanți se încrucișează, cei doi apărători își schimbă adversarii între ei, în loc să alerge după ei prin tot terenul. Așa nu ne ciocnim și nu rămâne nimeni liber. Totul se face vorbind, tare și clar.', s: { obiecte: cu(SCHIMB, ['p', 'r'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce strigă apărătorul care predă un atacant?', var: ['„Al tău!”', '„Gol!”', 'nimic'], corect: '„Al tău!”', bine: 'Corect! Iar colegul răspunde „Al meu!”.', rau: 'Cel care predă strigă „Al tău!”, iar colegul care preia spune „Al meu!”.' } },
  { c: 'B', q: { text: 'De ce schimbăm adversarii între noi?', var: ['ca să nu ne ciocnim și să nu rămână nimeni liber', 'ca să ne odihnim', 'ca să încurcăm arbitrul'], corect: 'ca să nu ne ciocnim și să nu rămână nimeni liber', bine: 'Bravo! Apărarea lucrează ca o echipă.', rau: 'Schimbul de oameni ne ferește de ciocniri și nu lasă niciun atacant liber.' } },
  { c: 'B', poza: 'arata', t: 'Toate acestea cer atenție și comunicare. O apărare care vorbește e o apărare puternică. Iar dacă un coleg greșește, îl ajutăm, nu îl certăm.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce face un apărător bun.', s: { obiecte: [], card: { titlu: '⭐ Apărarea în echipă', randuri: ['Scot mingea cu palma deschisă, doar mingea', 'Din spate doar dacă ajung curat la minge', 'Nu smulg mingea, nu lovesc brațul', 'Culoarele: ne strângem spre atacantul cu mingea', 'Predau: „Al tău!” · Preiau: „Al meu!”'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Scoatem mingea cu palma deschisă, atingând doar mingea. Nu o smulgem din mâini și nu lovim brațul. Închidem culoarele strângându-ne spre atacantul cu mingea. La predare strigăm „Al tău!”, la preluare „Al meu!”.' });
  return [
    e('Scoatem mingea din dribling cu palma...', null, 'deschisă', ['strânsă pumn', 'la spate']),
    e('Să smulgi mingea din mâinile atacantului este...', null, 'o greșeală', ['voie', 'o fentă']),
    e('Spațiul liber dintre doi apărători se numește...', null, 'culoar', ['semicerc', 'tabelă']),
    e('🔁 Cel care preia atacantul strigă...', 'Ce strigă apărătorul care preia atacantul?', '„Al meu!”', ['„Al tău!”', '„Pauză!”']),
    e('Ca să închidem un culoar, apărătorii se...', null, 'strâng', ['depărtează', 'așază']),
    e('Din spate scoatem mingea doar dacă...', null, 'ajungem curat la ea', ['împingem atacantul', 'nu vede arbitrul']),
  ];
}
