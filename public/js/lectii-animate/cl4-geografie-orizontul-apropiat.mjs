// Geografie, clasa a IV-a: Orizontul apropiat – clasa, școala, cartierul (sau satul), localitatea; orientarea după
// repere și după punctele cardinale; distanțele în jurul nostru (pași, metri, kilometri, timpul de mers). Localitatea
// Valea Florilor este inventată; copilul e invitat să se gândească la locurile lui. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-orizontul-apropiat', titlu: 'Clasa, școala, cartierul, localitatea: orientare și distanțe', icon: '🏫', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-orizontul-apropiat'] };
export const CAPITOLE = ['Pornim', 'Locurile din jur', 'Orientarea', 'Distanțele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 30, c: '#fde68a' });

const TREPTE = [
  ob('t1', '🪑', 'clasa', 70, 130, 64), sag('s1', 145, 130), ob('t2', '🏫', 'școala', 225, 130, 64), sag('s2', 305, 130),
  ob('t3', '🏘️', 'cartierul sau satul', 390, 130, 64), sag('s3', 470, 130), ob('t4', '🏙️', 'localitatea', 550, 130, 64),
];
// Valea Florilor, în jurul școlii
const VF = [
  ob('sc', '🏫', 'școala', 312, 175, 70), ob('pa', '🌳', 'parcul', 312, 55, 54), ob('pr', '🏛️', 'primăria', 312, 290, 54),
  ob('po', '🌉', 'podul', 500, 175, 54), ob('ma', '🏪', 'magazinul', 124, 175, 54), et('n', 'N ↑', 575, 40, '#bfdbfe', 20),
];
const DRUM = [
  ob('casa', '🏠', 'casa Anei', 90, 170, 70), ob('scoala', '🏫', 'școala', 534, 170, 70),
  { k: 'linie', w: '· · · · · · · · · · · · · · ·', x: 312, y: 170, m: 26, c: '#fde68a' },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi, globul pământesc care iubește călătoriile. Azi pornim în cea mai apropiată călătorie: prin locurile pe care le vezi în fiecare zi.', s: { obiecte: [ob('g', '🌍', '', 312, 160, 130)] } },
  { c: 'C', poza: 'gandeste', t: 'Adică prin clasă, prin școală și pe drumul spre casă? Pe acolo merg în fiecare zi!' },

  // Locurile din jur
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Locurile pe care le vedem și le străbatem zilnic formează orizontul apropiat. Pornim din clasă, ieșim în școală, apoi în cartier sau în sat și, la sfârșit, cuprindem toată localitatea.', s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Clasa este încăperea în care învățăm, cu bănci, tablă și ferestre. Școala are mai multe clase, o curte și, uneori, o sală de sport.', s: { obiecte: cu(TREPTE, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cartierul este o parte a unui oraș, cu străzi, case sau blocuri și magazine. La sat, spunem satul sau ulița noastră. Satul sau orașul în care locuim este localitatea noastră.', s: { obiecte: cu(TREPTE, ['t3', 't4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea cuprinde cel mai mult loc?', var: ['localitatea', 'școala', 'clasa'], corect: 'localitatea', bine: 'Corect! Localitatea cuprinde școala, străzile, casele și toate cartierele.', rau: 'Clasa e în școală, iar școala e în localitate. Localitatea cuprinde cel mai mult loc.' }, s: { obiecte: TREPTE } },

  // Orientarea
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să nu ne rătăcim, ne orientăm după repere. Un reper este un obiect ușor de recunoscut, care nu se mută din loc: o clădire, un pod, un copac mare.', s: { obiecte: VF } },
  { c: 'C', poza: 'gandeste', t: 'Atunci o mașină parcată nu e un reper bun. Mâine poate fi în altă parte!' },
  { c: 'B', q: { text: 'Care este un reper bun pentru drumul spre școală?', var: ['podul de peste râu', 'o mașină parcată', 'un nor de pe cer'], corect: 'podul de peste râu', bine: 'Bravo! Podul stă mereu în același loc, așa că îl recunoști oricând.', rau: 'Un reper bun nu se mută din loc. Mașina pleacă, norul trece, dar podul rămâne acolo.' } },
  { c: 'B', poza: 'arata', t: 'Ne mai orientăm după punctele cardinale. Iată Valea Florilor, o localitate inventată. Parcul este la nord de școală, iar primăria, la sud.', s: { obiecte: cu(VF, ['pa', 'pr'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe planul Văii Florilor, ce se află la est de școală?', var: ['podul', 'magazinul', 'parcul'], corect: 'podul', bine: 'Corect! Nordul e sus, deci estul e în dreapta: acolo este podul.', rau: 'Pe plan, nordul e sus și estul e în dreapta. În dreapta școlii este podul. Magazinul e la vest.' }, s: { obiecte: VF } },

  // Distanțele
  { cap: 3, c: 'B', poza: 'arata', t: 'Cât de departe este școala? Distanța o putem măsura în pași, în metri sau în kilometri. Un kilometru are o mie de metri.', s: { obiecte: DRUM, creta: ['1 km = 1 000 m'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Ana locuiește la cinci sute de metri de școală. Pe jos, face cam șapte minute. Putem spune distanța și prin timpul de mers.', s: { obiecte: [...DRUM, et('d', '500 m ≈ 7 minute pe jos', 312, 120, '#fde68a', 20)], creta: ['1 km = 1 000 m'], cretaY: 250 } },
  { c: 'B', q: { text: 'În ce măsurăm distanța dintre două localități?', var: ['în kilometri', 'în centimetri', 'în litri'], corect: 'în kilometri', bine: 'Bravo! Între localități sunt distanțe mari, așa că folosim kilometrii.', rau: 'Centimetrii sunt prea mici, iar litrii măsoară lichide. Distanțele mari le măsurăm în kilometri.' }, s: { obiecte: [ob('l1', '🏘️', 'Valea Florilor', 110, 170, 70), ob('l2', '🏙️', 'orașul vecin', 514, 170, 70), et('d', '12 km', 312, 130, '#fde68a', 22)], creta: [] } },
  { c: 'B', q: { text: 'Matei merge 900 m până la școală, Ioana 400 m. Cine locuiește mai aproape?', rostit: 'Matei merge nouă sute de metri până la școală, iar Ioana patru sute de metri. Cine locuiește mai aproape?', var: ['Ioana', 'Matei'], corect: 'Ioana', bine: 'Corect! Patru sute de metri este mai puțin decât nouă sute, deci Ioana e mai aproape.', rau: 'Mai aproape înseamnă o distanță mai mică. Patru sute de metri este mai puțin decât nouă sute: Ioana e mai aproape.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu fac cam zece minute până la școală. Mâine număr și câți pași sunt!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Gândește-te acum la locurile tale: clasa, școala, strada și localitatea ta. Ține minte regula!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Orizontul apropiat', randuri: ['Clasa → școala → cartierul sau satul → localitatea.', 'Ne orientăm după repere care nu se mută și după punctele cardinale.', 'Distanțele: în pași, metri, kilometri sau în timp de mers.', '1 kilometru = 1 000 de metri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Orizontul apropiat: clasa, școala, cartierul sau satul, localitatea. Reperele nu se mută din loc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce cuprinde orizontul apropiat?', null, 'locurile pe care le vedem zilnic', ['doar țările vecine', 'doar planetele'], 'Orizontul apropiat: clasa, școala, cartierul, localitatea.'),
    e('Care este un reper bun?', null, 'un copac mare din parc', ['un câine care aleargă', 'o bicicletă lăsată pe stradă'], 'Reperul bun stă mereu în același loc.'),
    e('Câți metri are un kilometru?', null, '1 000', ['100', '10'], 'Un kilometru are o mie de metri.'),
    e('Satul sau orașul în care locuim se numește:', null, 'localitate', ['cartier', 'clasă'], 'Localitatea este satul sau orașul nostru.'),
    e('Pe un plan, nordul este:', null, 'sus', ['jos', 'în stânga'], 'Pe plan și pe hartă, nordul este sus.'),
    e('Distanța de la casă la școală: 300 m sau 3 km. Care e mai scurtă?', 'Distanța de la casă la școală: trei sute de metri sau trei kilometri. Care e mai scurtă?', '300 m', ['3 km'], 'Trei kilometri înseamnă trei mii de metri.'),
  ];
}
