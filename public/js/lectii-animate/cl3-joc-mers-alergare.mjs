// Joc și mișcare, clasa a III-a: jocuri și ștafete cu mers și alergare: încălzirea, predarea ștafetei,
// Poșta merge, Vizitiul și căluțul, Șoarecele și pisica; alergăm doar în loc liber. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-mers-alergare', titlu: 'Jocuri și ștafete cu mers și alergare', icon: '🏃', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-mers-alergare'] };
export const CAPITOLE = ['Pornim', 'Ștafeta', 'Vizitiul și căluțul', 'Șoarecele și pisica', 'Regula'];

// copii așezați în cerc, în jurul centrului tablei
const cerc = (n, e = '🧒', cx = 312, cy = 200, rx = 200, ry = 140) =>
  Array.from({ length: n }, (_, i) => ({ k: `c${i}`, e, m: 42, x: Math.round(cx + rx * Math.cos((2 * Math.PI * i) / n)), y: Math.round(cy + ry * Math.sin((2 * Math.PI * i) / n)) }));

const INCALZIRE = coloanaCuv([['i1', 'Mers pe vârfuri'], ['i2', 'Mers pe călcâie'], ['i3', 'Genunchii sus'], ['i4', 'Alergare ușoară']], 80, { m: 24 }, 75);
// două echipe în coloană, linia de start și jaloanele
const STAFETA = [
  { k: 'start', w: 'START', box: true, bg: '#fde68a', m: 20, x: 200, y: 40 },
  ...[0, 1, 2].map((i) => ({ k: `a${i}`, e: '🧒', m: 46, x: 60 + i * 50, y: 130 })),
  ...[0, 1, 2].map((i) => ({ k: `b${i}`, e: '👧', m: 46, x: 60 + i * 50, y: 280 })),
  { k: 'ja', e: '🔺', m: 50, x: 540, y: 130 },
  { k: 'jb', e: '🔺', m: 50, x: 540, y: 280 },
];
const SOARECE = [...cerc(10), { k: 'soarece', e: '🐭', m: 60, x: 312, y: 200 }, { k: 'pisica', e: '🐱', m: 60, x: 590, y: 60 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La ora de Joc și mișcare învățăm prin joacă. Azi alergăm în ștafete și jucăm trei jocuri vechi: Poșta merge, Vizitiul și căluțul, Șoarecele și pisica.', s: { obiecte: rand([['posta', '✉️', 'Poșta merge'], ['cal', '🐴', 'Vizitiul și căluțul'], ['sor', '🐭', 'Șoarecele și pisica']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Înainte de orice joc ne încălzim: mers pe vârfuri, pe călcâie, cu genunchii sus, apoi alergare ușoară. Așa mușchii și încheieturile se pregătesc de efort.', s: { obiecte: INCALZIRE } },
  { c: 'B', poza: 'arata', t: 'Ne trebuie și loc liber: terenul școlii sau sala de sport, fără bănci și ghiozdane în cale. Șireturile sunt legate, iar un adult supraveghează jocul.', s: { obiecte: rand([['teren', '🏟️', 'teren liber'], ['siret', '👟', 'șireturi legate'], ['adult', '🧑‍🏫', 'un adult de față']], 170, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să alerg și pe holul școlii, în pauză?' },
  { c: 'B', poza: 'arata', t: 'Pe hol nu. Acolo trec mulți colegi, sunt uși și colțuri. Alergăm doar unde jocul a fost pregătit pentru asta.' },
  { c: 'B', q: { text: 'Ce facem înainte de orice joc cu alergare?', var: ['ne încălzim', 'bem suc', 'stăm pe bancă'], corect: 'ne încălzim', bine: 'Corect! Încălzirea pregătește mușchii pentru efort.', rau: 'Înainte de joc ne încălzim: mers pe vârfuri, pe călcâie, alergare ușoară.' }, s: { obiecte: INCALZIRE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ștafeta e o întrecere pe echipe. Fiecare echipă stă în coloană câte unul, în spatele liniei de start. Primul aleargă până la jalon, îl ocolește și se întoarce.', s: { obiecte: STAFETA } },
  { c: 'B', poza: 'arata', t: 'Abia când se întoarce, bate palma următorului coleg. Asta e predarea ștafetei. Cine pornește înainte să fie atins greșește, iar tura se repetă.', s: { obiecte: cu(STAFETA, ['a2', 'b2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În jocul Poșta merge, ștafeta e o scrisoare: un plic de carton sau un bețișor. Poștașul aleargă cu ea și o pune în mâna următorului coleg. Scrisoarea nu se aruncă!', s: { obiecte: [...STAFETA, { k: 'plic', e: '✉️', m: 44, x: 360, y: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă scap scrisoarea pe jos?' },
  { c: 'B', poza: 'bucuros', t: 'O ridici de unde a căzut și continui. Nu se supără nimeni: grija contează mai mult decât graba.' },
  { c: 'B', q: { text: 'Când pornește următorul alergător la ștafetă?', var: ['după ce e atins', 'când vrea el', 'înainte de start'], corect: 'după ce e atins', bine: 'Bravo! Pornim abia după ce colegul ne bate palma.', rau: 'Următorul pornește abia după ce colegul care se întoarce îl atinge.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La Vizitiul și căluțul lucrăm în perechi. Căluțul stă într-un cerc de gimnastică, în față. Vizitiul ține cercul din spate, ca pe niște hățuri.', s: { obiecte: [{ k: 'cal', e: '🐴', m: 90, x: 250, y: 170, l: 'căluțul' }, { k: 'cerc', w: '⭕', m: 90, x: 300, y: 170 }, { k: 'viz', e: '🧒', m: 90, x: 390, y: 170, l: 'vizitiul' }] } },
  { c: 'B', poza: 'arata', t: 'Perechea aleargă împreună până la jalon și înapoi. Vizitiul potrivește pasul după căluț și nu trage de cerc. La întoarcere, cei doi schimbă rolurile.' },
  { c: 'B', q: { text: 'La Vizitiul și căluțul, ce face vizitiul?', var: ['ține pasul căluțului', 'trage tare de cerc', 'aleargă înainte'], corect: 'ține pasul căluțului', bine: 'Corect! Perechea aleargă împreună, în același ritm.', rau: 'Vizitiul potrivește pasul după căluț și nu trage de cerc.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La Șoarecele și pisica facem un cerc, ținându-ne de mâini. Un copil e șoricelul, altul e pisica. Pisica îl fugărește pe șoricel, prin cerc și pe lângă el.', s: { obiecte: SOARECE } },
  { c: 'B', poza: 'arata', t: 'Cercul îl ajută pe șoricel: ridică brațele ca să-l lase să treacă și le coboară în fața pisicii. Când pisica îl prinde, alegem altă pereche de jucători.', s: { obiecte: cu(SOARECE, ['c0', 'c1'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci cercul e ca o casă cu uși care se deschid doar pentru șoricel!' },
  { c: 'B', q: { text: 'Ce face cercul când vine pisica?', var: ['coboară brațele', 'fuge din joc', 'se așază jos'], corect: 'coboară brațele', bine: 'Bravo! Așa îi închide drumul pisicii.', rau: 'Cercul coboară brațele în fața pisicii și le ridică pentru șoricel.' } },
  { c: 'B', poza: 'arata', t: 'În toate jocurile alergăm cu privirea înainte, ne ferim de colegi și ne oprim imediat la semnalul profesorului. După joc mergem încet un minut, ca să ni se liniștească respirația.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ne încălzim, alergăm doar în loc liber, pornim la ștafetă după ce suntem atinși și ne ajutăm colegii din joc.', s: { obiecte: [], card: { titlu: '⭐ Mers și alergare în joc', randuri: ['Ne încălzim și alergăm doar în loc liber', 'Ștafeta: pornesc după atingerea colegului', 'Vizitiul ține pasul căluțului', 'Cercul îl apără pe șoricel'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne încălzim, alergăm doar în loc liber și pornim la ștafetă după ce suntem atinși. La Poșta merge dăm scrisoarea din mână în mână, la Vizitiul și căluțul schimbăm rolurile, iar la Șoarecele și pisica cercul îl apără pe șoricel.' });
  return [
    e('Înainte de jocurile cu alergare facem...', null, 'încălzirea', ['un pui de somn', 'temele']),
    e('La ștafetă, următorul pornește când...', null, 'e atins de coleg', ['aude un zgomot', 'are chef']),
    e('✉️ În jocul Poșta merge, scrisoarea...', 'În jocul Poșta merge, ce facem cu scrisoarea?', 'o dăm din mână în mână', ['o aruncăm', 'o ascundem']),
    e('La Vizitiul și căluțul, după întoarcere...', null, 'schimbăm rolurile', ['ne certăm', 'ieșim din joc']),
    e('🐭 La Șoarecele și pisica, cercul îl ajută pe...', 'La Șoarecele și pisica, pe cine ajută cercul?', 'șoricel', ['pisică', 'profesor']),
    e('Pe holul școlii...', null, 'nu alergăm', ['facem ștafete', 'jucăm leapșa']),
  ];
}
