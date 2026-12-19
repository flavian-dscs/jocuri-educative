// Matematică, clasa a IV-a: Proprietățile adunării cu numere până la 1 000 000 (comutativitatea, asociativitatea, zero ca element
// neutru, cu numele lor), calcul rapid (grupări, rotunjire și compensare, și la scădere), estimarea rezultatului fără calcul exact,
// verificarea cu calculatorul (și tasta apăsată greșit). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-proprietati-adunare', titlu: 'Proprietățile adunării, estimare și calcul rapid', icon: '⚡', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-proprietati-adunare-calcul-rapid'] };
export const CAPITOLE = ['Pornim', 'Proprietățile', 'Calcul rapid', 'Estimăm și verificăm', 'Regula'];

// ecranul unui calculator: numerele apar fără spații între clase
const ecran = (w) => ({ k: 'calc', w, box: true, bg: '#1f2937', c: '#86efac', m: 46, l: 'ecranul calculatorului', x: 312, y: 110 });
const PASII = [
  { k: 'p1', e: '👀', l: 'privim numerele', m: 80, x: 110, y: 130 },
  { k: 'p2', e: '⚡', l: 'calculăm rapid', m: 80, x: 312, y: 130 },
  { k: 'p3', e: '✅', l: 'verificăm', m: 80, x: 514, y: 130 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia ai aflat secretele adunării. Azi le folosim cu numere până la un milion și învățăm trucuri de calcul rapid.' },
  { c: 'C', poza: 'gandeste', t: 'Calcul rapid cu numere atât de mari? Eu le adun în coloană, cifră cu cifră.' },
  { c: 'B', poza: 'arata', t: 'Coloana e sigură, dar uneori e lungă. Un bun socotitor privește întâi numerele și caută o cale scurtă. La sfârșit verifică rezultatul, cu estimarea sau cu calculatorul.', s: { obiecte: PASII, creta: [] } },

  // Proprietățile
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima proprietate este comutativitatea: schimbăm ordinea termenilor, iar suma rămâne aceeași. E mai ușor să pornim de la numărul mare: trei sute douăzeci de mii, și încă cinci mii.', s: { obiecte: [], creta: ['5 000 + 320 000 = ?', '320 000 + 5 000 = 325 000', '!5 000 + 320 000 = 325 000'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'A doua proprietate este asociativitatea: când adunăm trei termeni, îi grupăm cum ne convine. Două sute patruzeci și cinci de mii cu o sută cincizeci și cinci de mii fac fix patru sute de mii. Apoi adăugăm restul.', s: { creta: ['245 000 + 87 600 + 155 000', '= (245 000 + 155 000) + 87 600', '= 400 000 + 87 600', '!= 487 600'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'A treia proprietate: zero este element neutru. Orice număr, oricât de mare, adunat cu zero rămâne neschimbat.', s: { creta: ['704 316 + 0 = 704 316', '0 + 99 999 = 99 999'], cretaY: 130 } },
  { c: 'B', q: { text: 'Ce proprietate folosim? 58 000 + 312 000 = 312 000 + 58 000', rostit: 'Cincizeci și opt de mii plus trei sute douăsprezece mii egal trei sute douăsprezece mii plus cincizeci și opt de mii. Ce proprietate folosim?', var: ['comutativitatea', 'asociativitatea', 'elementul neutru'], corect: 'comutativitatea', bine: 'Corect! Am schimbat ordinea termenilor, iar suma a rămas aceeași. Aceasta este comutativitatea.', rau: 'Termenii și-au schimbat locul, iar suma nu s-a schimbat. Proprietatea se numește comutativitate.' }, s: { creta: ['58 000 + 312 000 = 312 000 + 58 000'], cretaY: 150 } },
  { c: 'B', q: { text: '136 500 + 48 200 + 63 500 = ?', rostit: 'O sută treizeci și șase de mii cinci sute plus patruzeci și opt de mii două sute plus șaizeci și trei de mii cinci sute. Caută doi termeni care fac un număr rotund. Cât fac?', var: ['248 200', '238 200', '248 000'], corect: '248 200', bine: 'Bravo! O sută treizeci și șase de mii cinci sute și șaizeci și trei de mii cinci sute fac fix două sute de mii. Plus patruzeci și opt de mii două sute: două sute patruzeci și opt de mii două sute.', rau: 'Grupăm primul termen cu ultimul: fac două sute de mii. Apoi adăugăm patruzeci și opt de mii două sute și obținem două sute patruzeci și opt de mii două sute.' }, s: { creta: ['136 500 + 48 200 + 63 500 = ?'], cretaY: 150 } },

  // Calcul rapid
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul truc de calcul rapid: grupările. Când avem mai mulți termeni, căutăm perechi care fac numere rotunde. Douăsprezece mii trei sute cu șapte mii șapte sute fac douăzeci de mii. Patruzeci și cinci de mii cu cincizeci și cinci de mii fac o sută de mii.', s: { creta: ['12 300 + 45 000 + 7 700 + 55 000', '= (12 300 + 7 700) + (45 000 + 55 000)', '= 20 000 + 100 000', '!= 120 000'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Al doilea truc: rotunjim un termen. Nouăzeci și opt de mii are cu două mii mai puțin decât o sută de mii. Deci adunăm o sută de mii, care e ușor, apoi scădem cele două mii puse în plus.', s: { creta: ['364 000 + 98 000', '= 364 000 + 100 000 − 2 000', '= 464 000 − 2 000', '!= 462 000'], cretaY: 60 } },
  { c: 'C', poza: 'gandeste', t: 'Deci la o sută nouăzeci și nouă de mii adun două sute de mii și apoi scad o mie?', s: { creta: ['199 000 = 200 000 − 1 000'], cretaY: 150 } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Rotunjim termenul în sus, apoi dăm înapoi ce am pus în plus. Trucul acesta se numește compensare.' },
  { c: 'B', q: { text: '275 000 + 99 000 = ?', rostit: 'Două sute șaptezeci și cinci de mii plus nouăzeci și nouă de mii. Adună o sută de mii, apoi scade o mie. Cât fac?', var: ['374 000', '376 000', '364 000'], corect: '374 000', bine: 'Bravo! Două sute șaptezeci și cinci de mii plus o sută de mii fac trei sute șaptezeci și cinci de mii. Minus o mie: trei sute șaptezeci și patru de mii.', rau: 'Adunăm o sută de mii și obținem trei sute șaptezeci și cinci de mii. Am pus o mie în plus, deci o scădem: trei sute șaptezeci și patru de mii.' }, s: { creta: ['275 000 + 99 000 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Trucul merge și la scădere, dar cu grijă. Din cinci sute treizeci de mii scădem o sută nouăzeci și nouă de mii. Dacă scădem două sute de mii, am scăzut o mie în plus. Deci la sfârșit adăugăm înapoi o mie.', s: { creta: ['530 000 − 199 000', '= 530 000 − 200 000 + 1 000', '= 330 000 + 1 000', '!= 331 000'], cretaY: 60 } },
  { c: 'B', q: { text: '620 000 − 198 000 = ?', rostit: 'Șase sute douăzeci de mii minus o sută nouăzeci și opt de mii. Cât fac?', var: ['422 000', '418 000', '432 000'], corect: '422 000', bine: 'Corect! Am scăzut două sute de mii, adică două mii în plus. Le adăugăm înapoi: patru sute douăzeci și două de mii.', rau: 'Șase sute douăzeci de mii minus două sute de mii fac patru sute douăzeci de mii. Am scăzut două mii prea mult, deci le adăugăm înapoi: patru sute douăzeci și două de mii.' }, s: { creta: ['620 000 − 198 000 = ?'], cretaY: 150 } },

  // Estimăm și verificăm
  { cap: 3, c: 'B', poza: 'arata', t: 'Estimarea înseamnă să aflăm cam cât iese, fără să calculăm exact. Rotunjim termenii, de exemplu la zeci de mii, și adunăm numerele rotunde. Semnul ondulat de pe tablă înseamnă aproximativ egal.', s: { creta: ['387 250 + 214 900', '≈ 390 000 + 210 000', '!≈ 600 000'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Calculul exact dă șase sute două mii o sută cincizeci, foarte aproape de estimare. Putem verifica și cu calculatorul. Pe ecranul lui, numerele apar fără spații între clase.', s: { obiecte: [ecran('602150')], creta: ['387 250 + 214 900 = 602 150 ✓'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Atenție: și la calculator putem apăsa greșit o tastă! Aici cineva a tastat douăzeci și unu de mii patru sute nouăzeci în loc de două sute paisprezece mii nouă sute. Rezultatul este foarte departe de estimare, deci știm că e greșit.', s: { obiecte: [ecran('408740')], creta: ['estimare: 600 000', 'pe ecran: 408 740 ✘'], cretaY: 230 } },
  { c: 'B', q: { text: 'Estimează: 498 600 + 302 250. Care rezultat poate fi corect?', rostit: 'Patru sute nouăzeci și opt de mii șase sute plus trei sute două mii două sute cincizeci. Estimează: care rezultat poate fi corect?', var: ['800 850', '700 850', '900 850'], corect: '800 850', bine: 'Bravo! Rotunjim: cinci sute de mii plus trei sute de mii fac opt sute de mii. Doar opt sute de mii opt sute cincizeci este aproape.', rau: 'Rotunjim la sute de mii: cinci sute de mii plus trei sute de mii fac opt sute de mii. Rezultatul trebuie să fie aproape de opt sute de mii.' }, s: { obiecte: [], creta: ['498 600 + 302 250 ≈ ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Privesc numerele, grupez sau rotunjesc, iar la sfârșit estimez și verific.', s: { creta: ['!500 000 + 300 000 = 800 000'], cretaY: 150 } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte proprietățile adunării și trucurile de calcul rapid.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Proprietățile adunării și calculul rapid', randuri: ['Comutativitatea: schimbăm ordinea termenilor, suma rămâne.', 'Asociativitatea: grupăm termenii care fac numere rotunde.', 'Zero este element neutru: nu schimbă suma.', 'Compensarea: 99 000 este 100 000 minus 1 000.', 'Estimăm rotunjind, apoi verificăm, chiar și cu calculatorul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută termeni care fac numere rotunde, rotunjește și compensează, apoi estimează ca să verifici.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('82 500 + 316 000 = 316 000 + ?', 'Optzeci și două de mii cinci sute plus trei sute șaisprezece mii egal trei sute șaisprezece mii plus ce număr?', '82 500', ['316 000', '398 500'], 'Schimbăm ordinea termenilor, iar suma rămâne aceeași.'),
    e('125 000 + 349 000 + 375 000 = ?', 'O sută douăzeci și cinci de mii plus trei sute patruzeci și nouă de mii plus trei sute șaptezeci și cinci de mii. Cât fac?', '849 000', ['749 000', '859 000'], 'Grupează primul termen cu ultimul: fac un număr rotund.'),
    e('463 000 + 199 000 = ?', 'Patru sute șaizeci și trei de mii plus o sută nouăzeci și nouă de mii. Cât fac?', '662 000', ['664 000', '652 000'], 'Adună două sute de mii, apoi scade mia pusă în plus.'),
    e('800 000 − 299 000 = ?', 'Opt sute de mii minus două sute nouăzeci și nouă de mii. Cât fac?', '501 000', ['499 000', '511 000'], 'Scade trei sute de mii, apoi adaugă înapoi mia scăzută în plus.'),
    e('Cam cât face 312 800 + 489 100?', 'Trei sute douăsprezece mii opt sute plus patru sute optzeci și nouă de mii o sută. Cam cât face, dacă rotunjim?', '800 000', ['700 000', '900 000'], 'Rotunjește fiecare termen, apoi adună numerele rotunde.'),
    e('Calculatorul arată: 254 800 + 31 600 = 570 400. Este corect?', 'Pe ecranul calculatorului: două sute cincizeci și patru de mii opt sute plus treizeci și una de mii șase sute egal cinci sute șaptezeci de mii patru sute. Este corect?', 'nu, o tastă greșită', ['da, e corect'], 'Estimează: cam două sute cincizeci de mii plus treizeci de mii. Rezultatul de pe ecran e mult prea mare.'),
  ];
}
