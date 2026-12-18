// Matematică și explorarea mediului, clasa a II-a: de ce se fac zi și noapte – rotația Pământului în jurul axei (cam 24 de ore), experimentul cu lanterna, răsăritul și apusul. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-zi-noapte', titlu: 'De ce se fac zi și noapte?', icon: '🌗', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-zi-noapte'] };
export const CAPITOLE = ['Pornim', 'Rotația', 'Experiment', 'Răsărit și apus', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', c) => ({ k, w, box: true, m: 22, x, y, bg, ...(c ? { c } : {}) });
const AXA = [
  { k: 'axa', w: '│', x: 312, y: 180, m: 260, c: '#fca5a5' },
  { k: 'glob', e: '🌍', x: 312, y: 180, m: 150 },
  { k: 'rot', w: '↻', x: 312, y: 180, m: 200, c: '#fef9c3' },
  et('pn', 'Polul Nord', 470, 50, '#bfdbfe'), et('ps', 'Polul Sud', 470, 320, '#e0e7ff'),
];
const LANTERNA = [
  { k: 'lan', e: '🔦', l: 'Soarele', x: 90, y: 180, m: 90 },
  { k: 'raze', w: '〰〰', x: 200, y: 180, m: 40, c: '#fef08a' },
  et('zi', 'ZI', 310, 180, '#fde047'), et('no', 'NOAPTE', 430, 180, '#1e3a8a', '#ffffff'),
];
const LANTERNA_ROT = [...LANTERNA, { k: 'rot', w: '↻', x: 370, y: 180, m: 200, c: '#fef9c3' }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm de ce după zi vine noaptea, iar după noapte vine din nou ziua.' },
  { c: 'C', poza: 'gandeste', t: 'Oare Soarele pleacă de pe cer seara?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Așa pare, dar de fapt se mișcă Pământul. Pământul se rotește în jurul axei sale, ca un titirez. Axa este o linie închipuită, care trece prin Polul Nord și prin Polul Sud.', s: { obiecte: AXA } },
  { c: 'B', poza: 'arata', t: 'O rotire completă durează cam o zi, adică douăzeci și patru de ore. În acest timp, locul în care trăim trece și prin zi, și prin noapte.', s: { obiecte: AXA, creta: ['1 rotire = cam 24 de ore'], cretaY: 370 } },
  { c: 'B', q: { text: 'Cât durează o rotire a Pământului în jurul axei sale?', var: ['cam o zi', 'o săptămână', 'un an'], corect: 'cam o zi', bine: 'Bravo! O rotire durează cam douăzeci și patru de ore.', rau: 'O rotire a Pământului în jurul axei durează cam o zi, adică douăzeci și patru de ore. Un an durează drumul în jurul Soarelui.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Facem un experiment! Într-o cameră întunecată aprindem o lanternă: ea este Soarele. O minge mare este Pământul.', s: { obiecte: [{ k: 'lan', e: '🔦', l: 'Soarele', x: 160, y: 170, m: 110 }, { k: 'min', e: '⚽', l: 'Pământul', x: 440, y: 170, m: 110 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lanterna luminează doar jumătatea mingii care stă spre ea. Pe partea luminată este zi, iar pe partea din umbră este noapte.', s: { obiecte: LANTERNA } },
  { c: 'B', poza: 'arata', t: 'Acum rotim încet mingea. Un punct desenat pe ea trece din lumină în întuneric, apoi iar în lumină. Exact așa trecem și noi de la zi la noapte.', s: { obiecte: LANTERNA_ROT } },
  { c: 'B', q: { text: 'Pe ce parte a Pământului este zi?', var: ['pe partea luminată', 'pe partea din umbră'], corect: 'pe partea luminată', bine: 'Corect! E zi acolo unde ajunge lumina Soarelui.', rau: 'Ziua este pe partea Pământului luminată de Soare.' } },
  { c: 'B', q: { text: 'Când la noi e zi, ce este pe partea cealaltă a Pământului?', var: ['noapte', 'tot zi'], corect: 'noapte', bine: 'Bravo! Când noi ne jucăm afară, copiii de pe partea cealaltă dorm.', rau: 'Soarele luminează doar o jumătate a Pământului, așa că pe partea cealaltă e noapte.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru că Pământul se rotește, nouă ni se pare că Soarele se plimbă pe cer. Dimineața răsare la est, la prânz este sus pe cer, iar seara apune la vest.', s: { obiecte: [et('est', 'EST', 90, 300, '#fed7aa'), { k: 's1', e: '🌅', l: 'răsărit', x: 130, y: 220, m: 70 }, { k: 's2', e: '☀️', l: 'prânz', x: 312, y: 80, m: 80 }, { k: 's3', e: '🌇', l: 'apus', x: 494, y: 220, m: 70 }, et('vest', 'VEST', 534, 300, '#fed7aa')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Noaptea, partea noastră de Pământ este întoarsă de la Soare. Atunci vedem pe cer Luna și stelele.', s: { obiecte: rand([['n1', '🌙', 'Luna'], ['n2', '✨', 'stelele']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Unde răsare Soarele?', var: ['la est', 'la vest'], corect: 'la est', bine: 'Corect! Soarele răsare la est și apune la vest.', rau: 'Soarele răsare la est, dimineața, și apune la vest, seara.' } },
  { c: 'C', poza: 'bucuros', t: 'Deci Soarele nu pleacă nicăieri. Pământul se învârte!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ziua și noaptea se fac pentru că Pământul se rotește în jurul axei sale.', s: { obiecte: [], card: { titlu: '⭐ Ziua și noaptea', randuri: ['Pământul se rotește în jurul axei sale.', 'O rotire durează cam 24 de ore.', 'Partea luminată de Soare are zi, cealaltă are noapte.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Pământul se rotește în jurul axei sale cam într-o zi. Partea luminată de Soare are zi.' });
  return [
    e('De ce se fac zi și noapte?', 'Pământul se rotește', ['Soarele se stinge', 'Luna acoperă Soarele']),
    e('Cât durează o rotire a Pământului?', 'cam o zi', ['o oră', 'o lună']),
    e('Prin ce trece axa Pământului?', 'prin cei doi poli', ['prin Soare', 'prin Lună']),
    e('Unde apune Soarele?', 'la vest', ['la est']),
    e('Pe partea Pământului care nu e luminată este:', 'noapte', ['zi']),
    e('Ce vedem noaptea pe cer?', 'Luna și stelele', ['Soarele de prânz', 'curcubeul']),
  ];
}
