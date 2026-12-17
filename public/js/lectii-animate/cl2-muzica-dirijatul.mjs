// Muzică și mișcare, clasa a II-a: Dirijatul intuitiv: semnul de pregătire, de pornire și de oprire; tare și încet arătate cu mâna. Profesor: Noti.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-dirijatul', titlu: 'Dirijăm cântecul', icon: '🙌', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-dirijatul-intuitiv'] };
export const CAPITOLE = ['Pornim', 'Începutul', 'Sfârșitul', 'Tare și încet', 'Regula'];

const mana = (e, w, bg) => [{ k: 'mana', e, x: 170, y: 190, m: 120 }, { k: 'sens', w, box: true, bg, m: 26, x: 430, y: 190 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Până acum ai pornit cântecul la semnalul doamnei învățătoare. Azi tu dai semnalele, ca un dirijor adevărat!' },
  { c: 'C', poza: 'gandeste', t: 'Ce face un dirijor?' },
  { c: 'B', poza: 'bucuros', t: 'Dirijorul conduce corul doar cu mâinile, fără niciun cuvânt. Toți îl privesc și îl înțeleg. Mâinile lui spun când pornim, când ne oprim și cât de tare cântăm.', s: { obiecte: [{ k: 'mana', e: '🙌', x: 312, y: 110, m: 110 }, { k: 'sens', e: '🎼', x: 312, y: 280, m: 80 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul semn este pregătirea. Ridici mâinile în fața ta și privești corul. Toți stau drept și iau aer.', s: { obiecte: mana('🙌', 'Mâinile sus: ne pregătim', '#bfdbfe') } },
  { c: 'B', poza: 'arata', t: 'Al doilea semn este pornirea. Cobori mâna hotărât, ca și cum ai bate o dată în aer. În acel moment, toți încep deodată.', s: { obiecte: mana('👇', 'Mâna coboară: începem', '#bbf7d0') } },
  { c: 'C', poza: 'bucuros', t: 'Sus, luăm aer, jos și cântăm!' },
  { c: 'B', q: { text: 'Dirijorul ridică mâinile. Ce face corul?', var: ['ia aer și așteaptă', 'începe să vorbească', 'pleacă din clasă'], corect: 'ia aer și așteaptă', bine: 'Corect! E semnul de pregătire.', rau: 'Mâinile ridicate înseamnă pregătire: corul ia aer și așteaptă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să oprești cântecul, faci un mic cerc cu mâna și strângi palma, ca și cum ai prinde un fluture. Sunetul se oprește la toți odată.', s: { obiecte: mana('✊', 'Palma se strânge: ne oprim', '#fecdd3') } },
  { c: 'B', poza: 'arata', t: 'Apoi lași mâinile jos, încet. Abia atunci corul se relaxează. Până atunci, toți stau nemișcați și ascultă liniștea.' },
  { c: 'B', q: { text: 'Cum arată semnul de oprire?', var: ['strângem palma', 'batem din picior', 'ne întoarcem cu spatele'], corect: 'strângem palma', bine: 'Bravo! Prindem sunetul în palmă și toți se opresc.', rau: 'Semnul de oprire: un mic cerc cu mâna, apoi strângem palma.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mâinile arată și cât de tare cântăm. Mișcări mari, cu brațele larg deschise, înseamnă tare. Mișcări mici, cu mâinile apropiate, înseamnă încet.', s: { obiecte: coloanaCuv([['g1', '👐  Mișcări mari: tare'], ['g2', '🤏  Mișcări mici: încet']], 140, { m: 28 }, 110) } },
  { c: 'B', poza: 'arata', t: 'Mai sunt două semne. Palma întoarsă în jos, care coboară încet, cere: mai încet! Palma întoarsă în sus, care urcă, cere: mai tare!', s: { obiecte: coloanaCuv([['g1', '🤚 ⬇️  Mai încet'], ['g2', '✋ ⬆️  Mai tare']], 140, { m: 28 }, 110) } },
  { c: 'B', q: { text: 'Dirijorul face mișcări mici, cu mâinile apropiate. Cum cântăm?', var: ['încet', 'tare'], corect: 'încet', bine: 'Corect! Mâini apropiate, sunet mic.', rau: 'Mișcările mici înseamnă că cântăm încet.' } },
  { c: 'B', q: { text: 'Palma întoarsă în sus urcă încet. Ce cere dirijorul?', var: ['mai tare', 'mai încet', 'oprire'], corect: 'mai tare', bine: 'Bravo! Sunetul crește odată cu mâna.', rau: 'Palma care urcă cere să cântăm mai tare.' } },
  { c: 'B', poza: 'arata', t: 'Acum dirijează, pe rând, câte un copil. Cântăm Melc, melc, codobelc: o dată tare, apoi încet, ca un ecou. Dirijorul arată totul doar cu mâinile.', s: { obiecte: [{ k: 'mana', e: '🐌', x: 312, y: 130, m: 100 }, { k: 'sens', w: 'Melc, melc, codobelc!', box: true, m: 30, x: 312, y: 280 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am oprit tot corul doar cu o mână!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: dirijorul vorbește cu mâinile. Le ridică pentru pregătire, coboară mâna ca să pornim, strânge palma ca să ne oprim.', s: { obiecte: [], card: { titlu: '⭐ Dirijăm cântecul', randuri: ['Mâinile sus: ne pregătim și luăm aer', 'Mâna coboară: începem toți deodată', 'Palma se strânge: ne oprim toți odată', 'Mișcări mari: tare; mișcări mici: încet'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Mâinile sus: pregătire. Mâna coboară: pornim. Palma se strânge: ne oprim. Mișcările mari cer tare, cele mici cer încet.' });
  return [
    e('Cel care conduce corul cu mâinile este...', null, 'dirijorul', ['solistul', 'spectatorul']),
    e('Mâna dirijorului coboară hotărât. Corul...', null, 'începe să cânte', ['se oprește', 'pleacă']),
    e('Dirijorul strânge palma. Corul...', null, 'se oprește', ['cântă mai tare', 'începe']),
    e('Brațele larg deschise cer să cântăm...', null, 'tare', ['încet', 'în gând']),
    e('Palma întoarsă în jos coboară. Cântăm...', null, 'mai încet', ['mai tare', 'mai repede']),
    e('Dirijorul ne spune ce să facem...', null, 'cu mâinile', ['cu vorbe', 'în scris']),
  ];
}
