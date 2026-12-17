// Matematică și explorarea mediului, clasa a II-a: Mediul de viață – pădurea (etajele pădurii, copaci cu frunze căzătoare și conifere, animalele pădurii). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-padurea', titlu: 'Mediul de viață: pădurea', icon: '🌲', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-padurea'] };
export const CAPITOLE = ['Pornim', 'Etajele pădurii', 'Copacii', 'Animalele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, m: 22, x, y, bg });
// pădurea pe etaje: copacii sus, arbuștii la mijloc, ierburile, florile și ciupercile jos
const ETAJE = [
  { k: 'e1', e: '🌳', x: 120, y: 80, m: 70 }, { k: 'e2', e: '🌲', x: 220, y: 80, m: 70 }, { k: 'e3', e: '🌳', x: 320, y: 80, m: 70 },
  { k: 'e4', e: '🌿', x: 140, y: 200, m: 50 }, { k: 'e5', e: '🌿', x: 230, y: 200, m: 50 }, { k: 'e6', e: '🌿', x: 320, y: 200, m: 50 },
  { k: 'e7', e: '🌱', x: 130, y: 310, m: 36 }, { k: 'e8', e: '🌸', x: 190, y: 310, m: 36 }, { k: 'e9', e: '🍄', x: 250, y: 310, m: 36 }, { k: 'e10', e: '🌱', x: 310, y: 310, m: 36 },
];
const ET = [et('t1', 'copacii (arborii)', 500, 80), et('t2', 'arbuștii', 500, 200), et('t3', 'ierburi, flori, ciuperci', 500, 310)];
const lum = (chei) => [...ETAJE, ...ET.map((o) => (chei.includes(o.k) ? { ...o, lumina: true } : o))];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi facem o plimbare prin pădure și aflăm cine locuiește acolo.' },
  { c: 'C', poza: 'gandeste', t: 'În pădure e umbră și miroase a brad.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pădurea are mai multe etaje, ca un bloc. Sus de tot sunt coroanele copacilor înalți, care se mai numesc arbori.', s: { obiecte: lum(['t1']) } },
  { c: 'B', poza: 'arata', t: 'Mai jos sunt arbuștii, mai mici decât copacii, ca alunul și măceșul. Jos de tot, pe sol, cresc ierburile, florile, ferigile, mușchiul și ciupercile.', s: { obiecte: lum(['t2', 't3']) } },
  { c: 'B', q: { text: 'Ce crește pe etajul de jos al pădurii?', var: ['ierburi și ciuperci', 'copacii înalți', 'norii'], corect: 'ierburi și ciuperci', bine: 'Bravo! Pe sol cresc ierburile, florile, mușchiul și ciupercile.', rau: 'Copacii sunt sus. Jos, pe sol, cresc ierburile și ciupercile.' }, s: { obiecte: ETAJE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Unii copaci au frunze late, ca stejarul și fagul. Toamna frunzele lor se îngălbenesc și cad. Ei sunt copaci cu frunze căzătoare.', s: { obiecte: [{ k: 'st', e: '🌳', l: 'stejarul, fagul', x: 200, y: 150, m: 120 }, { k: 'fr', e: '🍂', l: 'toamna frunzele cad', x: 424, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Alți copaci au frunze subțiri ca niște ace, ca bradul și molidul. Ei rămân verzi și iarna. Se numesc conifere, pentru că au conuri.', s: { obiecte: [{ k: 'br', e: '🌲', l: 'bradul, molidul', x: 200, y: 150, m: 120 }, { k: 'za', e: '❄️', l: 'verde și iarna', x: 424, y: 150, m: 90 }] } },
  { c: 'B', q: { text: 'Care copac rămâne verde și iarna?', var: ['bradul', 'stejarul', 'fagul'], corect: 'bradul', bine: 'Corect! Bradul are ace și rămâne verde tot anul.', rau: 'Stejarul și fagul își pierd frunzele toamna. Bradul rămâne verde.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În pădure trăiesc multe animale. Căprioara paște iarbă și frunze fragede. Mistrețul scormonește pământul după rădăcini și ghinde.', s: { obiecte: rand([['a1', '🦌', 'căprioara'], ['a2', '🐗', 'mistrețul']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Veverița adună toamna alune și ghinde și le ascunde pentru iarnă. Ursul mănâncă mult toamna, apoi doarme iarna în bârlog.', s: { obiecte: rand([['a3', '🐿️', 'veverița'], ['a4', '🐻', 'ursul']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Ce face ursul iarna?', var: ['doarme în bârlog', 'înoată în mare', 'zboară spre sud'], corect: 'doarme în bârlog', bine: 'Bravo! Ursul doarme iarna în bârlog, după ce a mâncat mult toamna.', rau: 'Ursul nu zboară și nu trăiește în mare. Iarna doarme în bârlog.' } },
  { c: 'B', poza: 'arata', t: 'Bufnița vânează noaptea: vede bine pe întuneric și zboară fără zgomot. Ciocănitoarea bate cu ciocul în scoarța copacilor ca să scoată insectele.', s: { obiecte: rand([['a5', '🦉', 'bufnița'], ['a6', '🐦', 'ciocănitoarea']], 150, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și vulpea? Ce mănâncă ea?' },
  { c: 'B', poza: 'arata', t: 'Vulpea vânează alte animale. Iepurele mănâncă iarbă, iar vulpea vânează iepuri. Așa, în pădure, fiecare își are hrana lui.', s: { obiecte: [{ k: 'h1', e: '🌱', l: 'iarba', x: 120, y: 150, m: 80 }, { k: 'h2', w: '➜', x: 220, y: 150, m: 40 }, { k: 'h3', e: '🐇', l: 'iepurele', x: 320, y: 150, m: 80 }, { k: 'h4', w: '➜', x: 420, y: 150, m: 40 }, { k: 'h5', e: '🦊', l: 'vulpea', x: 520, y: 150, m: 80 }] } },
  { c: 'B', q: { text: 'Cine îl vânează pe iepure?', var: ['vulpea', 'căprioara', 'veverița'], corect: 'vulpea', bine: 'Corect! Vulpea vânează iepuri, iar iepurele mănâncă iarbă.', rau: 'Căprioara și veverița nu vânează. Vulpea îl vânează pe iepure.' } },
  { c: 'B', poza: 'arata', t: 'Pădurea ne dă aer curat, lemn și fructe de pădure. Este și casa multor animale. De aceea o ocrotim: nu facem zgomot, nu rupem crengi și nu lăsăm gunoaie.', s: { obiecte: rand([['o1', '🌳', 'aer curat'], ['o2', '🫐', 'fructe de pădure'], ['o3', '🏡', 'casă pentru animale']], 150, { m: 80 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: pădurea are etaje, copaci de două feluri și multe animale.', s: { obiecte: [], card: { titlu: '⭐ Pădurea', randuri: ['Etaje: copaci, arbuști, ierburi.', 'Stejarul pierde frunzele, bradul nu.', 'Animale: căprioara, ursul, veverița, bufnița.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Pădurea are copaci, arbuști și ierburi. Acolo trăiesc căprioara, ursul, veverița, bufnița și vulpea.' });
  return [
    e('Care este cel mai înalt etaj al pădurii?', 'copacii', ['arbuștii', 'ierburile']),
    e('Ce arbust crește în pădure?', 'alunul', ['bradul', 'nufărul']),
    e('Ce copac are ace?', 'molidul', ['stejarul', 'fagul']),
    e('Ce animal strânge alune pentru iarnă?', 'veverița', ['bufnița', 'căprioara']),
    e('Ce pasăre vânează noaptea?', 'bufnița', ['vrabia', 'rața']),
    e('Ce animal doarme iarna în bârlog?', 'ursul', ['căprioara', 'iepurele']),
  ];
}
