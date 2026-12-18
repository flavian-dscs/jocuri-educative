// Comunicare în limba română, clasa a II-a: descriem un fenomen al naturii cu ajutorul simțurilor (ce vedem,
// auzim, simțim), facem descrierea vie (cuvinte care arată cum sunt lucrurile, comparații cu „ca”) și
// descriem o persoană în ordine (cum arată, cum este, ce îi place). Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-descriem', titlu: 'Descriem un obiect, un fenomen, o persoană', icon: '🌦️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-descriem'] };
export const CAPITOLE = ['Pornim', 'Fenomenul', 'Comparația', 'Persoana', 'Regula'];

const PLOAIA = [
  { k: 'nor', e: '🌧️', x: 312, y: 70, m: 80 },
  { k: 's1', e: '👀', x: 70, y: 170, m: 44 },
  { k: 's2', e: '👂', x: 70, y: 250, m: 44 },
  { k: 's3', e: '👃', x: 70, y: 330, m: 44 },
  ...coloanaCuv([['l1', 'Norii negri acoperă cerul.'], ['l2', 'Picături mari bat în geam.'], ['l3', 'Aerul miroase a pământ ud.']], 170, { m: 24 }, 80, 340),
];
const ION = [
  { k: 'ion', e: '👴', x: 312, y: 60, m: 70 },
  ...coloanaCuv([
    ['i1', 'Vecinul meu, domnul Ion, este înalt.'],
    ['i2', 'Are părul cărunt și ochii căprui.'],
    ['i3', 'Este glumeț și harnic.'],
    ['i4', 'Îi place să îngrijească trandafirii.'],
  ], 150, { m: 22 }, 65),
];
const comp = (k1, e, w) => [{ k: k1, e, x: 120, y: 0, m: 70 }, { k: `${k1}w`, w, box: true, m: 26, x: 390, y: 0 }];
const COMP = [...comp('c1', '❄️', 'Zăpada este albă ca laptele.'), ...comp('c2', '🪶', 'Fulgii sunt ușori ca puful.')].map((o, i) => ({ ...o, y: i < 2 ? 140 : 270 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. În clasa întâi ai descris obiecte și persoane. Azi descriem și un fenomen al naturii și învățăm să facem descrierea mai frumoasă.' },
  { c: 'C', poza: 'gandeste', t: 'Ce este un fenomen al naturii?' },
  { c: 'B', poza: 'arata', t: 'Ploaia, ninsoarea, vântul, curcubeul: lucruri care se petrec în natură. Le descriem cu ajutorul simțurilor: ce vedem, ce auzim, ce simțim.', s: { obiecte: rand([['f1', '🌧️', 'ploaia'], ['f2', '🌨️', 'ninsoarea'], ['f3', '🌬️', 'vântul'], ['f4', '🌈', 'curcubeul']], 180, { m: 80 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă cum descriu o ploaie de vară. Norii negri acoperă cerul. Picături mari bat în geam. Aerul miroase a pământ ud.', s: { obiecte: PLOAIA } },
  { c: 'B', q: { text: 'Ce auzim în această descriere?', var: ['picăturile în geam', 'norii negri', 'mirosul de pământ'], corect: 'picăturile în geam', bine: 'Bravo! Auzim picăturile care bat în geam.', rau: 'Norii îi vedem, mirosul îl simțim, iar picăturile care bat în geam le auzim.' }, s: { obiecte: cu(PLOAIA, ['s2', 'l2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cuvintele care arată cum sunt lucrurile fac descrierea vie. Nu spunem doar nori, ci nori negri și grei. Nu doar picături, ci picături mari și reci.', s: { obiecte: [{ k: 'nor', e: '🌧️', x: 312, y: 110, m: 100 }, { k: 'd1', w: 'nori', box: true, m: 28, x: 170, y: 260, tai: true }, { k: 'd2', w: 'nori negri și grei', box: true, bg: '#bbf7d0', m: 28, x: 420, y: 260 }] } },
  { c: 'B', q: { text: 'Care descriere este mai vie?', var: ['Ninge cu fulgi pufoși.', 'Ninge.'], corect: 'Ninge cu fulgi pufoși.', bine: 'Corect! Cuvântul pufoși ne ajută să vedem ninsoarea.', rau: 'Ninge cu fulgi pufoși ne arată mai bine cum este ninsoarea.' }, s: { obiecte: [{ k: 'nin', e: '🌨️', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Putem și compara, cu ajutorul cuvântului ca. Zăpada este albă ca laptele. Fulgii sunt ușori ca puful.', s: { obiecte: COMP } },
  { c: 'C', poza: 'bucuros', t: 'Atunci și eu pot spune: soarele strălucește ca un bec uriaș!' },
  { c: 'B', q: { text: 'Completează: Cerul senin este albastru ca …', rostit: 'Ce cuvânt se potrivește? Cerul senin este albastru ca ce?', var: ['marea', 'cărbunele', 'zăpada'], corect: 'marea', bine: 'Frumos! Cerul senin este albastru ca marea.', rau: 'Cărbunele e negru, zăpada e albă. Marea este albastră, ca cerul senin.' }, s: { obiecte: [{ k: 'cer', e: '🌤️', x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când descriem o persoană, mergem în ordine. Întâi spunem cum arată: înălțimea, părul, ochii. Apoi cum este și ce îi place să facă.', s: { obiecte: ION.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Ascultă: Vecinul meu, domnul Ion, este înalt. Are părul cărunt și ochii căprui. Este glumeț și harnic. Îi place să îngrijească trandafirii.', s: { obiecte: ION } },
  { c: 'B', q: { text: 'Ce îi place domnului Ion?', var: ['să îngrijească trandafiri', 'să citească ziarul', 'să alerge'], corect: 'să îngrijească trandafiri', bine: 'Bravo! Îi place să îngrijească trandafirii.', rau: 'Ultima propoziție ne spune: îi place să îngrijească trandafirii.' }, s: { obiecte: cu(ION, 'i4', { lumina: true }) } },
  { c: 'B', q: { text: 'Care propoziție spune cum ESTE domnul Ion, nu cum arată?', rostit: 'Care propoziție spune cum este domnul Ion, nu cum arată?', var: ['Este glumeț și harnic.', 'Este înalt.', 'Are ochii căprui.'], corect: 'Este glumeț și harnic.', bine: 'Corect! Glumeț și harnic spun cum este el.', rau: 'Înălțimea și ochii arată cum arată. Glumeț și harnic spun cum este.' }, s: { obiecte: cu(ION, 'i3', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Când descriem pe cineva, folosim cuvinte potrivite și frumoase. Nu râdem niciodată de felul în care arată cineva.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem o descriere frumoasă.', s: { obiecte: [], card: { titlu: '⭐ Descriem', randuri: ['Fenomenul: ce vedem, ce auzim, ce simțim.', 'Cuvinte care arată cum sunt lucrurile; comparații cu ca.', 'Persoana: cum arată, cum este, ce îi place.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O descriere bună folosește simțurile și cuvinte care arată cum sunt lucrurile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce auzim când e furtună?', null, 'tunetul', ['curcubeul', 'fulgerul'], 'Fulgerul și curcubeul le vedem. Tunetul îl auzim.'),
    e('Completează: Zăpada e albă ca …', 'Ce cuvânt se potrivește? Zăpada e albă ca ce?', 'laptele', ['cărbunele', 'iarba']),
    e('Care descriere este mai vie?', null, 'Bate un vânt rece.', ['Bate vântul.']),
    e('Ce simțim pe piele când ninge?', null, 'fulgii reci', ['norii gri', 'cerul alb'], 'Pe piele simțim cât de reci sunt fulgii.'),
    e('Care cuvânt spune cum ESTE o persoană?', 'Care cuvânt spune cum este o persoană, nu cum arată?', 'răbdătoare', ['blondă', 'scundă'], 'Blondă și scundă spun cum arată persoana.'),
    e('Ce fenomen este? Pe cer apare un arc colorat, după ploaie.', null, 'curcubeul', ['ninsoarea', 'ceața']),
  ];
}
