// Arte vizuale și abilități practice, clasa pregătitoare: Privim fotografii și filme; facem prima fotografie. Profesor: Penso.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-foto-film', titlu: 'Fotografia și filmul', icon: '📷', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-fotografia-filmul'] };
export const CAPITOLE = ['Pornim', 'Fotografia', 'Filmul', 'Prima mea fotografie', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi vorbim despre fotografii și filme. Și ele sunt imagini care povestesc.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fotografia păstrează o clipă: o vacanță, o zi de naștere, prima zi de școală. Imaginea stă pe loc.', s: { obiecte: rand([['aparat', '📷'], ['poza', '🖼️']], 150, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Mama are o poză cu mine când eram bebeluș!' },
  { c: 'B', q: { text: 'Ce păstrează o fotografie?', var: ['o clipă', 'un miros', 'un sunet'], corect: 'o clipă', bine: 'Corect! Fotografia oprește o clipă în timp.', rau: 'Fotografia păstrează o clipă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Filmul e făcut din multe imagini care se schimbă repede. De aceea vedem personajele mișcându-se. Desenele animate sunt tot filme!', s: { obiecte: rand([['film', '🎬'], ['desene', '📺']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Prin ce se deosebește filmul de fotografie?', var: ['imaginile se mișcă', 'e mai mic', 'nu are culori'], corect: 'imaginile se mișcă', bine: 'Bravo! În film imaginile se mișcă.', rau: 'La film imaginile se mișcă; fotografia stă pe loc.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Facem prima fotografie, cu telefonul sau aparatul unui adult. Ținem aparatul nemișcat, cu ambele mâini, și apăsăm ușor.', s: { obiecte: coloanaCuv([['p1', '1. Aleg ce fotografiez'], ['p2', '2. Țin nemișcat'], ['p3', '3. Apăs ușor']], 100) } },
  { c: 'B', poza: 'arata', t: 'Fotografiem flori, jucării sau peisaje. Dacă vrem să fotografiem o persoană, o întrebăm întâi dacă e de acord.' },
  { c: 'B', q: { text: 'Ce facem înainte să fotografiem un prieten?', var: ['îl întrebăm dacă e de acord', 'fugim după el', 'nu-i spunem nimic'], corect: 'îl întrebăm dacă e de acord', bine: 'Corect! Cerem voie întâi.', rau: 'Întâi întrebăm persoana dacă e de acord.' } },
  { c: 'B', q: { text: 'Cum ținem aparatul ca poza să nu iasă mișcată?', var: ['nemișcat, cu ambele mâini', 'îl scuturăm', 'într-un deget'], corect: 'nemișcat, cu ambele mâini', bine: 'Bravo! Poza iese clară.', rau: 'Ținem aparatul nemișcat, cu ambele mâini.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fotografia păstrează o clipă, filmul arată mișcarea. Și cerem mereu voie înainte să fotografiem pe cineva.', s: { obiecte: [], card: { titlu: '⭐ Foto și film', randuri: ['Fotografia: o clipă', 'Filmul: imagini care se mișcă', 'Cer voie înainte de poză'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fotografia păstrează o clipă; filmul are imagini care se mișcă. Cerem voie înainte să fotografiem pe cineva.' });
  return [
    e('📷 Cu ce facem fotografii?', 'Cu ce facem fotografii?', 'cu aparatul foto', ['cu lingura', 'cu creionul']),
    e('🎬 Desenele animate sunt...', 'Ce sunt desenele animate?', 'filme', ['fotografii', 'cărți']),
    e('Fotografiem un coleg doar dacă...', null, 'e de acord', ['fuge', 'doarme']),
    e('O poză mișcată apare când aparatul...', null, 'se mișcă', ['stă nemișcat', 'e oprit']),
    e('Imaginea dintr-o fotografie...', null, 'stă pe loc', ['se mișcă', 'vorbește']),
  ];
}
