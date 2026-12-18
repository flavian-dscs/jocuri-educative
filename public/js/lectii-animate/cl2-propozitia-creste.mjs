// Comunicare în limba română, clasa a II-a: propoziția crescătoare – adăugăm cuvinte care răspund la
// unde? când? cum? ce?; scoatem cuvinte păstrând cine și ce face; mutăm cuvinte (uneori se schimbă
// înțelesul). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-propozitia-creste', titlu: 'Propoziția crescătoare', icon: '🌱', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-propozitia-creste'] };
export const CAPITOLE = ['Pornim', 'Adăugăm', 'Scoatem', 'Mutăm', 'Regula'];

const URS = { k: 'urs', e: '🐻💤', x: 312, y: 60, m: 70 };
const SCARA = coloanaCuv([
  ['u1', 'Ursul doarme.'],
  ['u2', 'Ursul doarme în bârlog.'],
  ['u3', 'Iarna, ursul doarme în bârlog.'],
  ['u4', 'Iarna, ursul doarme liniștit în bârlog.'],
], 140, { m: 26 }, 65);
// propoziția pe cartonașe, câte unul pentru fiecare grup de cuvinte: [cheie, text, x]
const carton = (items, y = 230, alt = {}) => items.map(([k, w, x]) => ({ k, w, box: true, m: 26, x, y, ...alt }));
const FATA = carton([['fa', 'Fata', 70], ['cu', 'culege', 170], ['fl', 'flori', 270], ['al', 'albe', 360], ['gr', 'în grădină', 500]]);
const CAINE = [{ k: 'ca', w: 'Câinele', x: 110 }, { k: 'alg', w: 'aleargă', x: 245 }, { k: 'du', w: 'după', x: 350 }, { k: 'pi', w: 'pisică.', x: 470 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi avem o propoziție fermecată: crește, se micșorează și își mută cuvintele!' },
  { c: 'C', poza: 'gandeste', t: 'O propoziție care crește? Ca o plantă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact ca o plantă! Pornim de la o sămânță mică: Ursul doarme. Ne spune cine și ce face.', s: { obiecte: [URS, SCARA[0]] } },
  { c: 'B', poza: 'arata', t: 'Întrebăm unde? Ursul doarme în bârlog. Întrebăm când? Iarna, ursul doarme în bârlog.', s: { obiecte: [URS, ...SCARA.slice(0, 3)] } },
  { c: 'B', poza: 'arata', t: 'Întrebăm cum? Iarna, ursul doarme liniștit în bârlog. Vezi cât a crescut?', s: { obiecte: [URS, ...cu(SCARA, 'u4', { lumina: true, bg: '#bbf7d0' })] } },
  { c: 'B', q: { text: 'Ce cuvinte răspund la întrebarea unde?', var: ['în bârlog', 'iarna', 'liniștit'], corect: 'în bârlog', bine: 'Bravo! Unde doarme ursul? În bârlog.', rau: 'Iarna spune când, liniștit spune cum, iar în bârlog spune unde.' } },
  { c: 'B', q: { text: 'Care propoziție a crescut din: Pisica bea.', rostit: 'Care propoziție a crescut din propoziția: Pisica bea.', var: ['Pisica bea lapte.', 'Pisica lapte.', 'Bea lapte?'], corect: 'Pisica bea lapte.', bine: 'Corect! Am adăugat ce bea pisica.', rau: 'Păstrăm cine și ce face, apoi adăugăm: Pisica bea lapte.' }, s: { obiecte: [{ k: 'pis', e: '🐱🥛', x: 312, y: 160, m: 110 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum invers: scoatem cuvinte. Fata culege flori albe în grădină.', s: { obiecte: [{ k: 'fe', e: '👧🌼', x: 312, y: 100, m: 90 }, ...FATA] } },
  { c: 'B', poza: 'arata', t: 'Scoatem cuvintele albe și în grădină. Rămâne: Fata culege flori. Propoziția s-a micșorat, dar are tot înțeles.', s: { obiecte: [{ k: 'fe', e: '👧🌼', x: 312, y: 100, m: 90 }, ...cu(FATA, ['al', 'gr'], { tai: true })] } },
  { c: 'B', poza: 'arata', t: 'Atenție: nu scoatem cuvântul care spune cine și nici cuvântul care spune ce face. Fără ele, propoziția se strică.' },
  { c: 'B', q: { text: 'Ce cuvânt NU putem scoate din: Fata culege flori.', rostit: 'Ce cuvânt nu putem scoate din propoziția: Fata culege flori.', var: ['culege', 'flori'], corect: 'culege', bine: 'Bravo! Culege spune ce face fata. Fără el, nu înțelegem nimic.', rau: 'Culege spune ce face fata, deci rămâne. Flori îl putem scoate: Fata culege.' }, s: { obiecte: [{ k: 'fe', e: '👧🌼', x: 312, y: 100, m: 90 }, ...FATA.slice(0, 3)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem și muta cuvinte. Ursul doarme iarna. Iarna, ursul doarme. Înțelesul a rămas același!', s: { obiecte: [URS, { k: 'm1', w: 'Ursul doarme iarna.', box: true, m: 28, x: 312, y: 170 }, { k: 'm2', w: 'Iarna, ursul doarme.', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 270 }] } },
  { c: 'B', poza: 'arata', t: 'Dar uneori mutarea schimbă totul. Câinele aleargă după pisică.', s: { obiecte: [{ k: 'an', e: '🐕💨🐈', x: 312, y: 110, m: 90 }, ...CAINE.map((o) => ({ ...o, box: true, m: 26, y: 250 }))] } },
  { c: 'B', poza: 'arata', t: 'Schimbăm locul cuvintelor câine și pisică: Pisica aleargă după câine. Acum cine fuge de cine?', s: { obiecte: [{ k: 'an', e: '🐈💨🐕', x: 312, y: 110, m: 90 }, ...CAINE.map((o) => ({ ...o, box: true, m: 26, y: 250 })).map((o) => (o.k === 'ca' ? { ...o, w: 'câine.', x: 470, lumina: true } : o.k === 'pi' ? { ...o, w: 'Pisica', x: 110, lumina: true } : o))] } },
  { c: 'C', poza: 'bucuros', t: 'Am schimbat doar două cuvinte între ele și s-a schimbat toată întâmplarea!' },
  { c: 'B', q: { text: 'Care propoziție spune același lucru ca: Mâine mergem la munte.', rostit: 'Care propoziție spune același lucru ca propoziția: Mâine mergem la munte.', var: ['Mergem mâine la munte.', 'Mergem la mare.', 'Mâine stăm acasă.'], corect: 'Mergem mâine la munte.', bine: 'Corect! Am mutat cuvântul mâine, dar înțelesul a rămas același.', rau: 'Mergem mâine la munte are aceleași cuvinte, doar mutate. Înțelesul e același.' }, s: { obiecte: [{ k: 'mun', e: '🏔️', x: 312, y: 160, m: 130 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se joacă propoziția fermecată.', s: { obiecte: [], card: { titlu: '⭐ Propoziția crescătoare', randuri: ['Adăugăm cuvinte: unde? când? cum? ce?', 'Scoatem cuvinte, dar păstrăm cine și ce face.', 'Mutăm cuvinte: uneori se schimbă înțelesul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întreabă: cine? ce face? unde? când? cum?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce cuvinte arată unde? Mihai se joacă în curte.', 'Ce cuvinte arată unde, în propoziția: Mihai se joacă în curte.', 'în curte', ['se joacă', 'Mihai']),
    e('Ce cuvânt arată când? Dimineața, bunica face clătite.', 'Ce cuvânt arată când, în propoziția: Dimineața, bunica face clătite.', 'dimineața', ['bunica', 'clătite']),
    e('Ce cuvânt arată cum? Melcul merge încet.', 'Ce cuvânt arată cum, în propoziția: Melcul merge încet.', 'încet', ['melcul', 'merge']),
    e('Ce cuvânt putem scoate? Puiul mic ciugulește.', 'Ce cuvânt putem scoate din propoziția: Puiul mic ciugulește.', 'mic', ['ciugulește', 'puiul'], 'Păstrăm cine și ce face.'),
    e('Care propoziție a crescut din: Vântul bate.', 'Care propoziție a crescut din propoziția: Vântul bate.', 'Vântul bate tare.', ['Vântul tare.', 'Bate vântul?']),
    e('Care propoziție spune altceva decât: Ursul fugărește lupul.', 'Care propoziție spune altceva decât propoziția: Ursul fugărește lupul.', 'Lupul fugărește ursul.', ['Ursul fugărește lupul.'], 'Uneori, dacă mutăm cuvintele, se schimbă înțelesul.'),
  ];
}
