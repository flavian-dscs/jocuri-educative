// Matematică și explorarea mediului, clasa I: Sortăm după două criterii (culoare și formă; tabel cu rânduri și coloane). Profesor: Cifo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl1-sortare-doua-criterii', titlu: 'Sortăm după două criterii', icon: '🗂️', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-sortare-doua-criterii'] };
export const CAPITOLE = ['Pornim', 'Un criteriu', 'Tabelul', 'Cu animale', 'Regula'];

// opt forme: 2 cercuri roșii, 3 pătrate roșii, 2 cercuri albastre, 1 pătrat albastru (cheile rămân, formele se mută)
const F = { rc1: '🔴', rc2: '🔴', rp1: '🟥', rp2: '🟥', rp3: '🟥', bc1: '🔵', bc2: '🔵', bp1: '🟦' };
const pune = (poz) => Object.entries(poz).map(([k, [x, y]]) => ({ k, e: F[k], x, y, m: 56 }));
const AMESTEC = pune({ rp1: [80, 150], bc1: [150, 150], rc1: [220, 150], bp1: [290, 150], rp2: [360, 150], rc2: [430, 150], bc2: [500, 150], rp3: [570, 150] });
const CULOARE = pune({ rc1: [100, 120], rc2: [170, 120], rp1: [100, 200], rp2: [170, 200], rp3: [240, 200], bc1: [400, 120], bc2: [470, 120], bp1: [400, 200] });
const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, m: 20, x, y, bg });
// tabelul: rândurile = culoarea, coloanele = forma
const TABEL = [
  et('t1', 'cerc', 330, 50), et('t2', 'pătrat', 510, 50), et('t3', 'roșu', 120, 150, '#fecaca'), et('t4', 'albastru', 120, 270, '#bfdbfe'),
  ...pune({ rc1: [300, 150], rc2: [365, 150], rp1: [450, 150], rp2: [510, 150], rp3: [570, 150], bc1: [300, 270], bc2: [365, 270], bp1: [510, 270] }),
];
const ANIMALE = [
  et('a1', 'cu blană', 330, 50), et('a2', 'cu pene', 510, 50), et('a3', 'domestice', 120, 150, '#bbf7d0'), et('a4', 'sălbatice', 120, 270, '#fed7aa'),
  { k: 'cai', e: '🐶', l: 'câinele', x: 330, y: 150, m: 60 }, { k: 'gai', e: '🐔', l: 'găina', x: 510, y: 150, m: 60 },
  { k: 'vul', e: '🦊', l: 'vulpea', x: 330, y: 270, m: 60 }, { k: 'buf', e: '🦉', l: 'bufnița', x: 510, y: 270, m: 60 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa pregătitoare am grupat obiectele după un singur criteriu. Azi le grupăm după două criterii deodată!' },
  { c: 'C', poza: 'gandeste', t: 'Două deodată? Cum adică?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite niște forme amestecate. Fiecare are o culoare și o formă: roșie sau albastră, cerc sau pătrat.', s: { obiecte: AMESTEC } },
  { c: 'B', poza: 'arata', t: 'Întâi le grupăm doar după culoare: formele roșii la stânga, formele albastre la dreapta.', s: { obiecte: [...CULOARE, et('t3', 'roșu', 170, 290, '#fecaca'), et('t4', 'albastru', 435, 290, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Câte forme roșii sunt?', var: [5, 3, 8], corect: 5, bine: 'Bravo! Două cercuri roșii și trei pătrate roșii: cinci forme.', rau: 'Numărăm formele roșii: două cercuri și trei pătrate. Sunt cinci.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum facem un tabel. Pe rânduri scriem culoarea, iar pe coloane scriem forma. Fiecare formă merge în căsuța unde se potrivesc amândouă criteriile.', s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'În căsuța pentru roșu și cerc stau cercurile roșii. În căsuța pentru albastru și pătrat stă pătratul albastru.', s: { obiecte: cu(TABEL, ['rc1', 'rc2', 'bp1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Câte pătrate roșii sunt?', var: [3, 2, 5], corect: 3, bine: 'Corect! În căsuța pentru roșu și pătrat sunt trei forme.', rau: 'Căutăm rândul roșu și coloana pătrat. Acolo sunt trei pătrate roșii.' }, s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Unde punem un cerc albastru?', var: ['albastru și cerc', 'roșu și cerc', 'albastru și pătrat'], corect: 'albastru și cerc', bine: 'Bravo! Este albastru și este cerc: merge pe rândul albastru, în coloana cerc.', rau: 'Ne uităm la amândouă criteriile: culoarea este albastră, forma este cerc.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem sorta și animalele după două criterii: dacă au blană sau pene, și dacă sunt domestice sau sălbatice.', s: { obiecte: ANIMALE } },
  { c: 'B', q: { text: 'Ce animal este sălbatic și are pene?', var: ['bufnița', 'găina', 'vulpea'], corect: 'bufnița', bine: 'Bravo! Bufnița trăiește în pădure și are pene.', rau: 'Găina are pene, dar este domestică. Vulpea este sălbatică, dar are blană. Bufnița le are pe amândouă.' } },
  { c: 'B', q: { text: 'Ce animal este domestic și are blană?', var: ['câinele', 'vulpea', 'găina'], corect: 'câinele', bine: 'Corect! Câinele trăiește lângă om și are blană.', rau: 'Vulpea are blană, dar este sălbatică. Găina este domestică, dar are pene. Câinele le are pe amândouă.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Fiecare lucru trebuie să se potrivească la ambele criterii.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la două criterii, ne uităm de două ori, o dată la fiecare criteriu.', s: { obiecte: [], card: { titlu: '⭐ Sortăm după două criterii', randuri: ['Alegem două criterii: culoare și formă.', 'Rândurile: un criteriu. Coloanele: celălalt.', 'În căsuță: ce se potrivește la amândouă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Verificăm amândouă criteriile, pe rând.' });
  return [
    e('Care formă este roșie și pătrată?', null, 'pătratul roșu', ['cercul roșu', 'pătratul albastru']),
    e('🔴🔴🟥🔵 Câte cercuri roșii sunt?', 'Cerc roșu, cerc roșu, pătrat roșu, cerc albastru. Câte cercuri roșii sunt?', 2, [3, 1]),
    e('Ce fruct este galben și lung?', null, 'banana', ['lămâia', 'mărul']),
    e('Ce animal trăiește în apă și are solzi?', null, 'peștele', ['rața', 'broasca']),
    e('Ce animal are pene și trăiește pe lângă casă?', null, 'găina', ['vulpea', 'pisica']),
    e('În tabel, rândurile arată culoarea. Ce pot arăta coloanele?', null, 'forma', ['tot culoarea', 'nimic']),
  ];
}
