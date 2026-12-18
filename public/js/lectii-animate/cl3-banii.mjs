// Matematică, clasa a III-a: Banii: leul și banul (1 leu = 100 de bani; monedele de 1, 5, 10, 50 de bani), prețuri în lei și bani, restul; euro și eurocentul (1 euro = 100 de eurocenți). Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cl3-banii', titlu: 'Leul și banul, euro și eurocentul', icon: '💰', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-banii'] };
export const CAPITOLE = ['Pornim', 'Leul și banul', 'Cumpărături și rest', 'Euro și eurocentul', 'Regula'];

// o monedă, desenată ca un cartonaș rotund
const moneda = (k, w, x, y, bg = '#fcd34d', m = 26) => ({ k, w, box: true, bg, c: '#78350f', m, x, y });
const MONEDE_RO = [['m1', '1 ban'], ['m5', '5 bani'], ['m10', '10 bani'], ['m50', '50 bani']].map(([k, w], i) => moneda(k, w, 120 + i * 128, 170));
const MONEDE_EU = [['e1', '1 c'], ['e2', '2 c'], ['e5', '5 c'], ['e10', '10 c'], ['e20', '20 c'], ['e50', '50 c'], ['e100', '1 €'], ['e200', '2 €']].map(([k, w], i) => moneda(k, w, 80 + (i % 4) * 155, i < 4 ? 130 : 230, i < 3 ? '#fdba74' : i < 6 ? '#fde68a' : '#e2e8f0'));
const et = (k, w, x, y, bg = '#bfdbfe', m = 26) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi mergem la cumpărături! Învățăm cum se împarte leul în bani mai mici și cum se plătește cu euro.' },
  { c: 'C', poza: 'gandeste', t: 'Bani mai mici decât un leu? Adică monedele din pușculiță?', s: { obiecte: [{ k: 'pusc', e: '🐷', m: 120, x: 312, y: 160 }] } },
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Exact! Leul se împarte în o sută de părți mici, numite bani. Un leu are o sută de bani.', s: { obiecte: [nota('n1', 1, 200, 160, 34), et('eg', '= 100 de bani', 430, 160, '#fde68a', 30)] } },
  { c: 'B', poza: 'arata', t: 'Monedele românești sunt de un ban, de cinci bani, de zece bani și de cincizeci de bani. Două monede de cincizeci de bani fac un leu.', s: { obiecte: [...MONEDE_RO], creta: ['50 de bani + 50 de bani = 1 leu'], cretaY: 270 } },
  { c: 'B', q: { text: 'Câte monede de 10 bani fac un leu?', rostit: 'Câte monede de zece bani fac un leu?', var: [10, 100, 5], corect: 10, bine: 'Bravo! Zece monede a câte zece bani fac o sută de bani, adică un leu.', rau: 'Un leu are o sută de bani. Zece ori zece fac o sută: zece monede.' }, s: { creta: ['? × 10 bani = 100 de bani'] } },
  { c: 'B', poza: 'arata', t: 'Prețurile se scriu cu lei și bani. Un covrig costă doi lei și cincizeci de bani.', s: { obiecte: [{ k: 'covrig', e: '🥨', m: 110, x: 200, y: 160 }, et('pret', '2 lei și 50 de bani', 440, 160, '#fde68a', 26)], creta: [] } },
  { c: 'B', q: { text: 'Ai 2 monede de 50 de bani și una de 10 bani. Câți bani ai?', rostit: 'Ai două monede de cincizeci de bani și una de zece bani. Câți bani ai în total?', var: [110, 60, 100], corect: 110, bine: 'Corect! Cincizeci plus cincizeci plus zece fac o sută zece bani, adică un leu și zece bani.', rau: 'Adunăm: cincizeci plus cincizeci fac o sută, plus zece fac o sută zece bani.' }, s: { obiecte: [moneda('a', '50 bani', 200, 170), moneda('b', '50 bani', 312, 170), moneda('c', '10 bani', 424, 170)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Un suc costă patru lei și cincizeci de bani. Plătești cu o bancnotă de cinci lei. Restul este cincizeci de bani, pentru că patru lei și cincizeci de bani, plus încă cincizeci de bani, fac cinci lei.', s: { obiecte: [{ k: 'suc', e: '🧃', m: 100, x: 150, y: 150 }, et('pret', '4 lei și 50 de bani', 150, 250, '#fde68a', 22), nota('n5', 5, 430, 150, 34), et('rest', 'rest: 50 de bani', 430, 250, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'O acadea costă 3 lei și 20 de bani. Plătești cu 4 lei. Câți bani primești rest?', rostit: 'O acadea costă trei lei și douăzeci de bani. Plătești cu patru lei. Câți bani primești rest?', var: [80, 20, 120], corect: 80, bine: 'Bravo! De la trei lei și douăzeci de bani până la patru lei mai sunt optzeci de bani.', rau: 'Din trei lei și douăzeci de bani, ca să ajungem la patru lei, mai trebuie optzeci de bani. Acesta e restul.' }, s: { obiecte: [{ k: 'guma', e: '🍭', m: 100, x: 200, y: 160 }, et('pret', '3 lei și 20 de bani', 440, 160, '#fde68a', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci restul este ce lipsește din preț până la banii pe care i-am dat?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Poți număra în sus, ca vânzătorul: de la trei lei și douăzeci de bani, încă optzeci de bani, și ajungi la patru lei. Sau poți scădea prețul din banii dați.', s: { creta: ['3 lei 20 bani + 80 bani = 4 lei'], cretaY: 280 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În multe țări din Europa se plătește cu euro. Și euro se împarte în o sută de părți mai mici, numite eurocenți. Un euro are o sută de eurocenți.', s: { obiecte: [moneda('e100', '1 €', 200, 160, '#e2e8f0', 34), et('eg', '= 100 de eurocenți', 430, 160, '#fde68a', 28)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Monedele euro sunt de unu, doi, cinci, zece, douăzeci și cincizeci de eurocenți, apoi de un euro și de doi euro. Pe tablă, eurocenții sunt scriși prescurtat.', s: { obiecte: MONEDE_EU } },
  { c: 'B', q: { text: 'O înghețată costă 2 euro. Ai o monedă de 1 euro și două de 50 de eurocenți. Îți ajung?', rostit: 'O înghețată costă doi euro. Ai o monedă de un euro și două monede de cincizeci de eurocenți. Îți ajung banii?', var: ['da, exact', 'nu', 'rămân bani'], corect: 'da, exact', bine: 'Corect! Două monede de cincizeci de eurocenți fac un euro. Cu încă un euro, ai exact doi euro.', rau: 'Cincizeci plus cincizeci de eurocenți fac un euro. Un euro plus un euro fac doi euro: exact cât costă.' }, s: { obiecte: [{ k: 'ing', e: '🍦', m: 90, x: 130, y: 160 }, moneda('e100', '1 €', 300, 160, '#e2e8f0', 26), moneda('a', '50 c', 420, 160, '#fde68a', 26), moneda('b', '50 c', 530, 160, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Câte monede de 5 bani fac 50 de bani?', rostit: 'Câte monede de cinci bani fac cincizeci de bani?', var: [10, 5, 45], corect: 10, bine: 'Bravo! Zece ori cinci fac cincizeci.', rau: 'Numărăm din cinci în cinci până la cincizeci: zece monede.' }, s: { obiecte: [], creta: ['? × 5 bani = 50 de bani'], cretaY: 160 } },
  { c: 'C', poza: 'bucuros', t: 'Leul are o sută de bani, iar euro are o sută de eurocenți. Seamănă!', s: { creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum socotim cu banii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Banii', randuri: ['Un leu = 100 de bani.', 'Un euro = 100 de eurocenți.', 'Restul: scădem prețul din banii dați.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: '1 leu = 100 de bani; 1 euro = 100 de eurocenți. Restul = banii dați − prețul.' });
  return [
    e('Câți bani are un leu?', null, 100, [10, 50]),
    e('Câte monede de 50 de bani fac un leu?', 'Câte monede de cincizeci de bani fac un leu?', 2, [5, 50]),
    e('Câți eurocenți are un euro?', null, 100, [10, 50]),
    e('Un caiet costă 4 lei. Plătești cu 10 lei. Câți lei primești rest?', 'Un caiet costă patru lei. Plătești cu zece lei. Câți lei primești rest?', 6, [14, 4]),
    e('Ai 3 monede de 10 bani și una de 50 de bani. Câți bani ai?', 'Ai trei monede de zece bani și una de cincizeci de bani. Câți bani ai în total?', 80, [60, 35]),
    e('Un măr costă 1 leu și 50 de bani. Câți lei costă 2 mere?', 'Un măr costă un leu și cincizeci de bani. Câți lei costă două mere?', 3, [2, 4]),
  ];
}
