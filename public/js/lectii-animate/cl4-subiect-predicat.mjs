// Limba și literatura română, clasa a IV-a: subiectul și predicatul – cele două cuvinte fără de care propoziția
// nu are sens; predicatul spune ce face (întrebarea ce face? / ce fac?) și poate avea mai multe cuvinte;
// subiectul spune cine face (cine? pentru ființe, ce? pentru lucruri), pus în fața predicatului; găsim întâi
// predicatul, apoi subiectul; subiectul poate sta și după predicat; perechea subiect–predicat poate fi singură
// o propoziție. Pas înainte față de cl3-verbul și cl3-substantivul. Exemple originale, de Bipo. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-subiect-predicat', titlu: 'Cine face? Ce face? Subiectul și predicatul', icon: '🧩', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-subiect-predicat'] };
export const CAPITOLE = ['Pornim', 'Predicatul', 'Subiectul', 'Perechea', 'Regula'];

const C_S = '#bfdbfe', C_P = '#bbf7d0';
// O propoziție scrisă cuvânt cu cuvânt, pe cartonașe: [text, rol]; rolul 's' = subiect, 'p' = predicat, 'x' = tăiat.
function prop(k, cuv, y = 110, mMax = 28, eticheta = true) {
  const lat = (w, m) => w.length * m * 0.56 + 26;
  let m = mMax;
  while (cuv.reduce((a, [w]) => a + lat(w, m) + 10, -10) > 596 && m > 14) m--;
  let x = 312 - cuv.reduce((a, [w]) => a + lat(w, m) + 10, -10) / 2;
  return cuv.map(([w, r], i) => {
    const o = { k: `${k}${i}`, w, box: true, m, x: Math.round(x + lat(w, m) / 2), y };
    x += lat(w, m) + 10;
    if (r === 's') Object.assign(o, { bg: C_S, lumina: true }, eticheta ? { l: 'subiect' } : {});
    if (r === 'p') Object.assign(o, { bg: C_P, lumina: true }, eticheta ? { l: 'predicat' } : {});
    if (r === 'x') o.tai = true;
    return o;
  });
}
const intreb = (k, w, y, bg = '#fde68a') => ({ k, w, box: true, bg, m: 22, x: 312, y });

const CATEL = [['Cățelul'], ['vecinului'], ['latră'], ['tare'], ['la'], ['poștaș.']];
const FETITA = [['Fetița'], ['desenează'], ['un'], ['fluture.']];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi descoperim cele două cuvinte de care o propoziție are cea mai mare nevoie: subiectul și predicatul.', s: { obiecte: [{ k: 'pz', e: '🧩', x: 312, y: 170, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cele mai importante cuvinte? Dar nu sunt toate cuvintele importante?' },
  { c: 'B', poza: 'arata', t: 'Facem un experiment. Propoziția mea este: Cățelul vecinului latră tare la poștaș. Acum scot cuvintele vecinului, tare, la și poștaș. Rămâne: cățelul latră. Tot înțelegem ce se întâmplă!', s: { obiecte: [{ k: 'cat', e: '🐕', x: 312, y: 70, m: 70 }, ...prop('a', CATEL.map(([w], i) => [w, [0, 2].includes(i) ? '' : 'x']), 200, 26)] } },
  { c: 'B', poza: 'arata', t: 'Dar dacă scot cuvântul latră, rămâne: cățelul vecinului tare la poștaș. Ce face cățelul? Nu mai știm! La fel se rupe propoziția fără cățelul. Cățelul și latră sunt stâlpii ei.', s: { obiecte: [{ k: 'cat', e: '🐕', x: 312, y: 70, m: 70 }, ...prop('a', CATEL.map(([w], i) => [w, i === 2 ? 'x' : '']), 200, 26)] } },

  // Predicatul
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul stâlp este predicatul. Predicatul spune ce face cineva sau ceva. Îl găsim cu întrebarea ce face, sau ce fac, când sunt mai mulți.', s: { obiecte: [{ k: 'fl', e: '🦋', x: 312, y: 70, m: 70 }, ...prop('f', FETITA.map(([w], i) => [w, i === 1 ? 'p' : '']), 190), intreb('q1', 'Ce face fetița? → desenează', 310)] } },
  { c: 'B', poza: 'arata', t: 'Fetița desenează un fluture. Ce face fetița? Desenează. Desenează este predicatul. Ai observat? Predicatul este un verb, cuvântul care arată acțiunea, pe care îl știi de anul trecut.' },
  { c: 'B', q: { text: 'Care este predicatul? „Bunicul repară gardul.”', rostit: 'Care este predicatul în propoziția: Bunicul repară gardul?', var: ['repară', 'bunicul', 'gardul'], corect: 'repară', bine: 'Bravo! Ce face bunicul? Repară. Repară este predicatul.', rau: 'Întrebăm: ce face bunicul? Repară. Predicatul spune ce face, deci este repară.' }, s: { obiecte: [{ k: 'gr', e: '🔨', x: 312, y: 90, m: 80 }, ...prop('b', [['Bunicul'], ['repară'], ['gardul.']], 230)] } },
  { c: 'B', poza: 'arata', t: 'Predicatul poate avea și mai multe cuvinte: au plantat, vor înflori, se joacă. Le luăm pe toate împreună, ca pe un singur predicat.', s: { obiecte: [...prop('m', [['au plantat', 'p'], ['vor înflori', 'p'], ['se joacă', 'p']], 170, 28, false)] } },
  { c: 'B', q: { text: 'Care este predicatul? „Copiii au plantat flori.”', rostit: 'Care este predicatul în propoziția: Copiii au plantat flori?', var: ['au plantat', 'plantat', 'flori'], corect: 'au plantat', bine: 'Perfect! Ce au făcut copiii? Au plantat. Ai luat predicatul întreg, cu ambele cuvinte.', rau: 'Ce au făcut copiii? Au plantat. Predicatul are două cuvinte și le luăm împreună.' }, s: { obiecte: [{ k: 'gr', e: '🌷', x: 312, y: 90, m: 80 }, ...prop('b', [['Copiii'], ['au'], ['plantat'], ['flori.']], 230)] } },

  // Subiectul
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea stâlp este subiectul. Subiectul arată cine face acțiunea. Îl găsim punând întrebarea cine în fața predicatului: cine desenează? Fetița. Fetița este subiectul.', s: { obiecte: [{ k: 'fl', e: '🦋', x: 312, y: 70, m: 70 }, ...prop('f', FETITA.map(([w], i) => [w, i === 1 ? 'p' : i === 0 ? 's' : '']), 190), intreb('q1', 'Cine desenează? → fetița', 310, C_S)] } },
  { c: 'B', poza: 'arata', t: 'Pentru ființe întrebăm cine. Pentru lucruri întrebăm ce. Clopoțelul sună. Ce sună? Clopoțelul. Clopoțelul este subiectul.', s: { obiecte: [{ k: 'fl', e: '🔔', x: 312, y: 70, m: 70 }, ...prop('f', [['Clopoțelul', 's'], ['sună.', 'p']], 190), intreb('q1', 'Ce sună? → clopoțelul', 310, C_S)] } },
  { c: 'B', q: { text: 'Care este subiectul? „Ursul doarme în bârlog.”', rostit: 'Care este subiectul în propoziția: Ursul doarme în bârlog?', var: ['ursul', 'doarme', 'bârlog'], corect: 'ursul', bine: 'Corect! Cine doarme? Ursul. Ursul este subiectul, iar doarme este predicatul.', rau: 'Întâi predicatul: ce face? Doarme. Apoi: cine doarme? Ursul. Acesta este subiectul.' }, s: { obiecte: [{ k: 'fl', e: '🐻', x: 312, y: 80, m: 80 }, ...prop('f', [['Ursul'], ['doarme'], ['în'], ['bârlog.']], 230)] } },
  { c: 'B', q: { text: 'Care este subiectul? „Trenul pleacă din gară.”', rostit: 'Care este subiectul în propoziția: Trenul pleacă din gară?', var: ['trenul', 'pleacă', 'gară'], corect: 'trenul', bine: 'Bravo! Ce pleacă din gară? Trenul. La lucruri întrebăm ce.', rau: 'Trenul este un lucru, deci întrebăm: ce pleacă? Trenul. El este subiectul.' }, s: { obiecte: [{ k: 'fl', e: '🚂', x: 312, y: 80, m: 80 }, ...prop('f', [['Trenul'], ['pleacă'], ['din'], ['gară.']], 230)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci subiectul este mereu primul cuvânt din propoziție?' },

  // Perechea
  { cap: 3, c: 'B', poza: 'arata', t: 'Nu întotdeauna! De aceea găsim întâi predicatul și abia apoi subiectul. Pe ramură cântă o mierlă. Ce face? Cântă. Cine cântă? O mierlă. Subiectul a venit după predicat.', s: { obiecte: [{ k: 'fl', e: '🐦', x: 312, y: 70, m: 70 }, ...prop('f', [['Pe'], ['ramură'], ['cântă', 'p'], ['o'], ['mierlă.', 's']], 200)] } },
  { c: 'B', q: { text: 'Care este subiectul? „În curte a intrat un cățel.”', rostit: 'Care este subiectul în propoziția: În curte a intrat un cățel?', var: ['cățel', 'curte', 'a intrat'], corect: 'cățel', bine: 'Excelent! Predicatul este a intrat. Cine a intrat? Un cățel. Subiectul stă la sfârșit.', rau: 'Întâi predicatul: a intrat. Apoi: cine a intrat? Un cățel. Curtea nu intră nicăieri, ea arată doar unde.' }, s: { obiecte: [{ k: 'fl', e: '🐶', x: 312, y: 80, m: 80 }, ...prop('f', [['În'], ['curte'], ['a'], ['intrat'], ['un'], ['cățel.']], 230)] } },
  { c: 'B', poza: 'arata', t: 'Subiectul și predicatul formează o pereche: unul spune cine, celălalt spune ce face. Împreună pot fi chiar o propoziție întreagă: Copiii râd. Soarele strălucește.', s: { obiecte: [...prop('r', [['Copiii', 's'], ['râd.', 'p']], 120), ...prop('t', [['Soarele', 's'], ['strălucește.', 'p']], 260)] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să fac și eu una: pisica toarce! Pisica este subiectul, toarce este predicatul.', s: { obiecte: [{ k: 'pi', e: '🐈', x: 312, y: 100, m: 90 }, ...prop('r', [['Pisica', 's'], ['toarce.', 'p']], 260)] } },
  { c: 'B', q: { text: 'Care cuvânt poate fi predicat? „Albina ___.”', rostit: 'Propoziției Albina îi lipsește un cuvânt. Care cuvânt poate fi predicatul?', var: ['zumzăie', 'floarea', 'galbenă'], corect: 'zumzăie', bine: 'Bravo! Albina zumzăie: zumzăie spune ce face albina, deci este predicatul.', rau: 'Predicatul spune ce face. Albina zumzăie. Floarea și galbenă nu arată o acțiune.' }, s: { obiecte: [{ k: 'pi', e: '🐝', x: 312, y: 100, m: 90 }, ...prop('r', [['Albina', 's'], ['___', 'p']], 260)] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum găsim stâlpii propoziției.', s: { obiecte: [], card: { titlu: '⭐ Subiectul și predicatul', randuri: ['Predicatul spune ce face: ce face? ce fac?', 'Subiectul spune cine face: cine? sau ce?', 'Găsim întâi predicatul, apoi subiectul.', 'Subiectul poate sta și după predicat.', 'Împreună pot forma o propoziție: Copiii râd.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Predicatul: ce face? Subiectul: cine face?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care este predicatul? „Mama gătește o supă.”', 'Care este predicatul în propoziția: Mama gătește o supă?', 'gătește', ['mama', 'supă'], 'Întrebăm: ce face mama?'),
    e('Care este subiectul? „Elevii cântă un cântec.”', 'Care este subiectul în propoziția: Elevii cântă un cântec?', 'elevii', ['cântă', 'cântec'], 'Întrebăm: cine cântă?'),
    e('Ce întrebare ne ajută să găsim subiectul?', null, 'cine face?', ['ce face?', 'unde?'], 'Subiectul este cel care face acțiunea.'),
    e('Care este subiectul? „Pe lac plutește o lebădă.”', 'Care este subiectul în propoziția: Pe lac plutește o lebădă?', 'lebădă', ['lac', 'plutește'], 'Întâi predicatul, plutește. Apoi: cine plutește?'),
    e('Care este predicatul? „Vrăbiile s-au ascuns sub streașină.”', 'Care este predicatul în propoziția: Vrăbiile s-au ascuns sub streașină?', 's-au ascuns', ['ascuns', 'vrăbiile', 'streașină'], 'Luăm predicatul întreg, cu toate cuvintele lui.'),
    e('Care propoziție are doar subiect și predicat?', null, 'Câinele latră.', ['Câinele latră la lună.', 'Latră tare la lună.'], 'Doar perechea: cine și ce face.'),
  ];
}
