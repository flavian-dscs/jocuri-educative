// Educație civică, clasa a IV-a: Cum ne comportăm cu prietenii și în locuri publice – prietenia (încredere, sprijin,
// sinceritate, respect); cum ne purtăm cu prietenii (ascultăm, împărțim, ne ținem cuvântul, ne cerem iertare, nu lăsăm
// pe nimeni deoparte); prietenul adevărat nu te pune să faci rău; locurile publice (folosite de toți) și regulile lor:
// liniște la teatru și la muzeu, rândul, curățenia, semnele, nu atingem exponatele, nu-i deranjăm pe ceilalți.
// Întâmplare originală: „Ziua lui Rareș”. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-comportament-prieteni-locuri-publice', titlu: 'Cum ne comportăm cu prietenii și în locuri publice', icon: '🎭', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-comportament-prieteni-locuri-publice'] };
export const CAPITOLE = ['Pornim', 'Cu prietenii', 'În locuri publice', 'Exersăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const ZIUA = [ob('r', '🎂', 'ziua lui Rareș', 110, 150, 90), ob('p', '👫', 'trei prieteni', 270, 150, 90), ob('t', '🎭', 'teatrul de păpuși', 430, 110, 70), ob('pa', '🌳', 'apoi, în parc', 430, 260, 60)];
const PRIETENIE = rand([['i', '🤝', 'încredere'], ['s', '💪', 'sprijin'], ['si', '🗣️', 'sinceritate'], ['r', '💛', 'respect']], 130, { m: 75 });
const CUM = coloanaCuv([['c1', '👂 ascult'], ['c2', '🍪 împart'], ['c3', '🤞 mă țin de cuvânt'], ['c4', '🙏 îmi cer iertare'], ['c5', '🙋 nu las pe nimeni deoparte']], 50, { m: 22, bg: '#dcfce7' }, 62);
const PUBLICE = rand([['str', '🛣️', 'strada'], ['parc', '🌳', 'parcul'], ['teatru', '🎭', 'teatrul'], ['muzeu', '🏛️', 'muzeul'], ['mag', '🏪', 'magazinul']], 120, { m: 64 });
const REGULI = coloanaCuv([['r1', '🤫 liniște la teatru, muzeu, spital'], ['r2', '🚶 aștept la rând'], ['r3', '🗑️ gunoiul, la coș'], ['r4', '🚫 nu ating exponatele'], ['r5', '🔕 nu-i deranjez pe ceilalți']], 50, { m: 22, bg: '#dcfce7' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre cum ne purtăm cu prietenii și în locurile publice, acolo unde suntem împreună cu mulți oameni pe care nu-i cunoaștem.', s: { obiecte: rand([['pr', '👫', 'prietenii'], ['oras', '🏙️', 'locurile publice']], 160, { m: 120 }) } },
  { c: 'B', poza: 'arata', t: 'Rareș își serbează ziua cu trei prieteni. Tatăl lui îi duce la teatrul de păpuși, apoi în parc. Hai să vedem cum se poartă copiii în ziua aceasta.', s: { obiecte: ZIUA } },
  { c: 'C', poza: 'bucuros', t: 'Ce zi frumoasă! Eu aș fi vrut să fiu și eu acolo.' },

  // Cu prietenii
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, prietenia. Prietenii au încredere unul în altul, se sprijină, își spun adevărul și se respectă. Prietenia nu se cumpără și nu se poruncește. Se construiește în timp.', s: { obiecte: PRIETENIE } },
  { c: 'B', poza: 'arata', t: 'Cu prietenii ascultăm, împărțim, ne ținem de cuvânt și ne cerem iertare când greșim. Și nu lăsăm pe nimeni deoparte. La ziua lui Rareș, Tudora era nouă în grup, iar ceilalți au avut grijă să stea și ea lângă ei.', s: { obiecte: CUM } },
  { c: 'B', q: { text: 'Ce face un prieten adevărat?', var: ['se ține de cuvânt', 'râde de tine cu alții', 'îți spune doar ce vrei să auzi'], corect: 'se ține de cuvânt', bine: 'Corect! Pe un prieten adevărat te poți bizui.', rau: 'Un prieten nu râde de tine și îți spune adevărul, chiar dacă e greu. Prietenul adevărat se ține de cuvânt.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un prieten îmi cere să fac ceva urât? Dacă refuz, poate nu mai e prietenul meu.' },
  { c: 'B', poza: 'arata', t: 'Un prieten adevărat nu te pune să faci rău. Poți spune: Nu, asta nu fac. Dacă se supără doar pentru că ai refuzat un lucru urât, înseamnă că nu se gândea la binele tău.', s: { obiecte: [et('nu', 'Nu, asta nu fac.', 312, 120, '#bfdbfe', 30), ob('pr', '🤝', 'prietenul adevărat înțelege', 312, 250, 70)] } },
  { c: 'B', q: { text: 'Un prieten îți cere să-i ascunzi geaca unui coleg, ca să râdă de el. Ce faci?', var: ['refuz și îi spun de ce', 'o ascund, e prietenul meu', 'o arunc pe jos'], corect: 'refuz și îi spun de ce', bine: 'Bravo! Refuzi un lucru urât, chiar dacă ți-l cere un prieten.', rau: 'Prietenia nu înseamnă să faci rău altora. Refuzi și îi spui de ce.' } },

  // În locuri publice
  { cap: 2, c: 'B', poza: 'arata', t: 'Locurile publice sunt locuri folosite de toți: strada, parcul, teatrul, muzeul, magazinul, spitalul. Acolo nu suntem singuri, așa că ne purtăm astfel încât să fie bine pentru toată lumea.', s: { obiecte: PUBLICE } },
  { c: 'B', poza: 'arata', t: 'La teatru, la muzeu sau la spital păstrăm liniștea. Așteptăm la rând. Aruncăm gunoiul la coș. Nu atingem exponatele de la muzeu. Și nu-i deranjăm pe ceilalți: telefonul stă fără sonor.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'La teatrul de păpuși, prietenii lui Rareș au râs la momentele vesele, dar n-au vorbit tare în timpul spectacolului. La sfârșit au aplaudat. Așa le-au arătat respect actorilor și celorlalți spectatori.', s: { obiecte: [ob('t', '🎭', 'spectacolul', 200, 150, 100), ob('ap', '👏', 'aplauze la sfârșit', 430, 150, 90)] } },
  { c: 'B', q: { text: 'În timpul spectacolului, vrei să-i spui ceva prietenului. Ce faci?', var: ['aștept pauza sau finalul', 'strig peste sală', 'îl trag de mânecă tot timpul'], corect: 'aștept pauza sau finalul', bine: 'Corect! Așa nu-i deranjezi nici pe actori, nici pe ceilalți spectatori.', rau: 'Dacă strigi sau îl tragi de mânecă, îi deranjezi pe toți. Aștepți pauza sau finalul.' } },
  { c: 'B', poza: 'arata', t: 'În parc, au mâncat câte o gogoașă. Coșul cel mai apropiat era plin. Rareș a pus ambalajele într-o pungă și le-a aruncat la coșul de la ieșire.', s: { obiecte: [ob('cos', '🗑️', 'coșul plin', 200, 150, 90), ob('pg', '🛍️', 'pun în pungă și duc mai departe', 430, 150, 80)] } },

  // Exersăm
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încerci tu. A doua zi, Rareș merge cu mama la muzeu și apoi la magazin. Alege ce ar fi potrivit să facă.', s: { obiecte: rand([['muzeu', '🏛️', 'muzeul'], ['mag', '🏪', 'magazinul']], 160, { m: 110 }) } },
  { c: 'B', q: { text: 'La muzeu, vezi un vas foarte vechi. Ce faci?', var: ['îl privesc fără să-l ating', 'îl ating să văd dacă e neted', 'mă sprijin de vitrină'], corect: 'îl privesc fără să-l ating', bine: 'Bravo! Exponatele vechi sunt fragile și trebuie păstrate pentru toți.', rau: 'Atingerea poate strica exponatele, care sunt foarte vechi. Le privești fără să le atingi.' } },
  { c: 'B', q: { text: 'La coada de la casa magazinului e multă lume. Ce faci?', var: ['aștept la rând', 'trec în față', 'împing coșul în ceilalți'], corect: 'aștept la rând', bine: 'Corect! Toți au venit înaintea ta și așteaptă la fel.', rau: 'Dacă treci în față, îi nedreptățești pe cei care așteaptă. Aștepți la rând.' } },
  { c: 'B', poza: 'bucuros', t: 'Seara, Rareș i-a mulțumit tatălui și prietenilor pentru ziua frumoasă. Prieteni buni, purtare frumoasă și o zi de ținut minte.', s: { obiecte: ZIUA } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne comportăm cu prietenii și în locurile publice.', s: { obiecte: [], card: { titlu: '⭐ Cu prietenii și în locuri publice', randuri: ['Prietenia: încredere, sprijin, sinceritate, respect.', 'Cu prietenii: ascult, împart, mă țin de cuvânt, nu las pe nimeni deoparte.', 'Un prieten adevărat nu mă pune să fac rău.', 'În locuri publice: liniște, rând, gunoiul la coș.', 'Mă port așa încât să fie bine pentru toți.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cu prietenii și în locurile publice ne purtăm așa încât să fie bine pentru toți.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă un loc public?', null, 'un loc folosit de toți', ['camera mea', 'un loc secret'], 'Strada, parcul, teatrul și muzeul sunt locuri publice.'),
    e('Pe ce se sprijină prietenia?', null, 'pe încredere', ['pe cadouri scumpe', 'pe porunci'], 'Prietenia înseamnă încredere, sprijin, sinceritate și respect.'),
    e('Un prieten îți cere să faci ceva urât. Ce spui?', null, 'Nu, asta nu fac.', ['Bine, orice pentru tine.', 'Fac, dar în secret.'], 'Un prieten adevărat nu te pune să faci rău.'),
    e('La muzeu, exponatele:', null, 'le privim fără să le atingem', ['le luăm acasă', 'le mutăm'], 'Exponatele sunt fragile și sunt pentru toți.'),
    e('Unde păstrăm liniștea?', null, 'la spital', ['pe terenul de fotbal', 'la un concurs de strigat'], 'La spital, la teatru și la muzeu păstrăm liniștea.'),
    e('Coșul din parc e plin. Ce faci cu ambalajul?', null, 'îl duc la alt coș', ['îl las lângă coș', 'îl arunc în iarbă'], 'Gunoiul ajunge doar la coș.'),
  ];
}
