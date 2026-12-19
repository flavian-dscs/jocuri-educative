// Limba și literatura română, clasa a III-a: harta textului, pe larg – organizatorul grafic (titlul în mijloc;
// în jur: personajele, locul, timpul, problema și rezolvarea); cuvintele care anunță locul (pe, în, la, lângă, sub)
// și timpul (apoi, a doua zi, când…); locul și timpul care se schimbă (drumul desenat cu săgeți); indiciile din care
// deducem anotimpul, momentul zilei și locul; capcane: „la” arată și locul, și timpul; locul doar pomenit în vorbele
// unui personaj; expresiile de timp mai rare (în zori, în amurg); aplicăm: povestim pe scurt cu ajutorul hărții.
// Texte originale: „Sania lui Tudor” și „Oul de pe alee”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-harta-textului-complet', baza: 'cl3-harta-textului', titlu: 'Harta textului: unde și când se petrece', icon: '🗺️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-harta-textului'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Sania lui Tudor', x: 312, y: 34, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'În prima zi a vacanței de iarnă, Tudor a ieșit cu sania'],
    ['r1', 'pe dealul din spatele școlii. Cățelul Bobi alerga după el.'],
    ['r2', 'La a treia coborâre, sania s-a înfundat într-un troian,'],
    ['r3', 'lângă pârâul înghețat. Bobi a lătrat până a venit Irina.'],
    ['r4', 'Împreună, copiii au scos sania și au urcat iar pe deal.'],
    ['r5', 'Când s-au aprins felinarele, au plecat acasă, fericiți.'],
  ], 84, { m: 17 }, 48),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });

// harta: titlul în mijloc, cinci căsuțe în jur (eticheta mică arată ce fel de căsuță e)
const casuta = (k, l, x, y, w = '?', bg = '#e2e8f0') => ({ k, w, l, box: true, bg, m: 17, x, y });
const HARTA_GOALA = [
  { k: 'hc', w: 'Sania lui Tudor', box: true, bg: '#fde68a', m: 22, x: 312, y: 200 },
  casuta('h1', 'Personajele', 312, 60), casuta('h2', 'Locul', 110, 200), casuta('h3', 'Timpul', 514, 200),
  casuta('h4', 'Problema', 170, 340), casuta('h5', 'Rezolvarea', 454, 340),
];
const H1 = casuta('h1', 'Personajele', 312, 60, 'Tudor, Bobi, Irina', '#bbf7d0');
const H2 = casuta('h2', 'Locul', 110, 200, 'deal ➜ troian ➜ acasă', '#bbf7d0');
const H3 = casuta('h3', 'Timpul', 514, 200, 'iarna, ziua ➜ seara', '#bbf7d0');
const H4 = casuta('h4', 'Problema', 170, 340, 'sania, în troian', '#bbf7d0');
const H5 = casuta('h5', 'Rezolvarea', 454, 340, 'au scos-o împreună', '#bbf7d0');
const harta = (...pline) => HARTA_GOALA.map((o) => pline.find((p) => p.k === o.k) || o);
const HARTA = harta(H1, H2, H3, H4, H5);

const OUL = [
  { k: 'titlu', w: 'Oul de pe alee', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['q0', 'Într-o după-amiază de mai, Sara a găsit un ou albastru pe alee.'],
    ['q1', 'S-a uitat în sus și a văzut un cuib pe o creangă joasă.'],
    ['q2', 'Paznicul parcului a urcat pe scară și a pus oul la loc.'],
    ['q3', 'A doua zi, Sara a auzit un ciripit subțire din cuib.'],
  ], 110, { m: 16 }, 60),
];
const LA = [
  { k: 'la1', w: 'la bunici', box: true, bg: '#bfdbfe', m: 26, x: 170, y: 120 },
  { k: 'la1q', w: 'Unde? → locul', m: 20, x: 170, y: 190 },
  { k: 'la2', w: 'la prânz', box: true, bg: '#fde68a', m: 26, x: 454, y: 120 },
  { k: 'la2q', w: 'Când? → timpul', m: 20, x: 454, y: 190 },
];
const indiciu = (w, e) => [{ k: 'ind', w, box: true, m: 22, x: 312, y: 110 }, { k: 'inde', e, x: 312, y: 260, m: 100 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi facem harta unui text, pe larg. Pe lângă cine, unde și când, adăugăm problema și rezolvarea.' },
  { c: 'C', poza: 'gandeste', t: 'O hartă pentru un text? Cu drumuri și săgeți?' },
  { c: 'B', poza: 'arata', t: 'Chiar cu drumuri! Ascultă textul Sania lui Tudor. În prima zi a vacanței de iarnă, Tudor a ieșit cu sania pe dealul din spatele școlii. Cățelul Bobi alerga după el.', s: { obiecte: lumina(['r0', 'r1']) } },
  { c: 'B', poza: 'arata', t: 'La a treia coborâre, sania s-a înfundat într-un troian, lângă pârâul înghețat. Bobi a lătrat până a venit Irina. Împreună, copiii au scos sania și au urcat iar pe deal. Când s-au aprins felinarele, au plecat acasă, fericiți.', s: { obiecte: lumina(['r2', 'r3', 'r4', 'r5']) } },
  { c: 'C', poza: 'bucuros', t: 'Bine că a lătrat Bobi! Așa a venit cineva să-l ajute pe Tudor.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Harta textului este un organizator grafic: un desen cu căsuțe, care arată dintr-o privire ce e important în text. În mijloc scriem titlul. În jur avem cinci căsuțe.', s: { obiecte: HARTA_GOALA } },
  { c: 'B', poza: 'arata', t: 'Prima căsuță: personajele, adică cei care participă la întâmplare. Tudor, cățelul Bobi și Irina. Bobi este și el personaj, pentru că face ceva important: latră și cheamă ajutor.', s: { obiecte: harta(H1) } },
  { c: 'B', q: { text: 'Cine este personajul principal?', rostit: null, var: ['Tudor', 'Irina', 'Bobi'], corect: 'Tudor', bine: 'Bravo! Întâmplarea este despre Tudor și sania lui. Bobi și Irina îl ajută.', rau: 'Toată întâmplarea este despre Tudor: el iese cu sania, lui i se înfundă sania. Tudor este personajul principal.' } },
  { c: 'B', poza: 'arata', t: 'A doua căsuță: locul. El răspunde la întrebarea unde. Cuvinte ca pe, în, la, lângă sau sub ne anunță, de obicei, un loc: pe dealul din spatele școlii, lângă pârâul înghețat.', s: { obiecte: lumina(['r1', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'În acest text, locul se schimbă: dealul, apoi troianul de lângă pârâu, iar dealul, apoi acasă. Pe hartă desenăm drumul cu săgeți, ca pe o hartă adevărată.', s: { obiecte: harta(H1, H2) } },
  { c: 'B', q: { text: 'Unde s-a înfundat sania?', rostit: null, var: ['lângă pârâul înghețat', 'în curtea școlii', 'în fața casei'], corect: 'lângă pârâul înghețat', bine: 'Corect! Sania s-a înfundat într-un troian, lângă pârâul înghețat. Cuvântul lângă ne-a anunțat locul.', rau: 'Citește rândurile trei și patru: un troian, lângă pârâul înghețat.' }, s: { obiecte: lumina(['r2', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'A treia căsuță: timpul. El răspunde la întrebarea când. În prima zi a vacanței de iarnă: aflăm și anotimpul. Cuvinte ca apoi, la a treia coborâre sau a doua zi arată cum trece timpul.', s: { obiecte: lumina(['r0', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Uneori timpul este ascuns într-un indiciu. Când s-au aprins felinarele? Felinarele se aprind când se întunecă. Deci copiii au plecat acasă seara.', s: { obiecte: lumina('r5') } },
  { c: 'B', q: { text: 'Când au plecat copiii acasă?', rostit: null, var: ['seara', 'dimineața', 'la prânz'], corect: 'seara', bine: 'Bravo! Felinarele aprinse sunt indiciul: se făcuse întuneric, deci era seară.', rau: 'Indiciul este: s-au aprins felinarele. Felinarele se aprind seara, când se întunecă.' }, s: { obiecte: harta(H1, H2, H3) } },
  { c: 'B', poza: 'arata', t: 'Orice întâmplare are o problemă, adică o încurcătură: sania s-a înfundat în troian. Și are o rezolvare, adică felul în care personajele ies din încurcătură: copiii au scos-o împreună.', s: { obiecte: HARTA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum completezi tu harta pentru un text nou, Oul de pe alee. Într-o după-amiază de mai, Sara a găsit un ou albastru pe alee. S-a uitat în sus și a văzut un cuib pe o creangă joasă.', s: { obiecte: cu(OUL, ['q0', 'q1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Paznicul parcului a urcat pe scară și a pus oul la loc. A doua zi, Sara a auzit un ciripit subțire din cuib. Spune-mi: cine sunt personajele, unde și când se petrece?', s: { obiecte: cu(OUL, ['q2', 'q3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Personajele sunt Sara și paznicul. Locul este aleea, iar timpul este o după-amiază de mai.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Dar locul și timpul se schimbă: oul ajunge înapoi în cuib, pe creangă. Iar întâmplarea se încheie a doua zi, cu ciripitul din cuib.', s: { obiecte: cu(OUL, ['q1', 'q3'], { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'Care este problema din text?', rostit: null, var: ['oul căzuse din cuib', 'Sara s-a rătăcit', 'paznicul a căzut'], corect: 'oul căzuse din cuib', bine: 'Corect! Încurcătura este oul căzut pe alee. Rezolvarea: paznicul l-a pus la loc în cuib.', rau: 'Încurcătura este oul găsit pe alee, căzut din cuib. Rezolvarea vine când paznicul îl pune la loc.' } },
  { c: 'B', q: { text: 'În ce anotimp se petrece întâmplarea?', rostit: null, var: ['primăvara', 'vara', 'toamna'], corect: 'primăvara', bine: 'Bravo! Luna mai este în primăvară. Și cuibul cu ouă este un indiciu de primăvară.', rau: 'Textul spune: o după-amiază de mai. Luna mai este în primăvară.' }, s: { obiecte: cu(OUL, 'q0', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cuvântul la apare și la loc, și la timp. La bunici ne arată locul. La prânz ne arată timpul. Ne întrebăm mereu: răspunde la unde sau la când?', s: { obiecte: LA } },
  { c: 'B', q: { text: '„La miezul nopții, ceasul a bătut de douăsprezece ori.” Ce arată „la miezul nopții”?', rostit: 'La miezul nopții, ceasul a bătut de douăsprezece ori. Ce arată cuvintele la miezul nopții?', var: ['timpul', 'locul'], corect: 'timpul', bine: 'Bravo! La miezul nopții răspunde la întrebarea când. Arată timpul, chiar dacă începe cu la.', rau: 'Întreabă-te: când a bătut ceasul? La miezul nopții. Deci arată timpul.' }, s: { obiecte: cu(LA, 'la2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un loc doar pomenit nu este locul întâmplării. Ascultă: Vara asta mergem la mare, a spus mama, la masa din bucătărie. Familia nu e la mare, ci în bucătărie.', s: { obiecte: [{ k: 'ind', w: 'Vara asta mergem la mare! a spus mama, la masa din bucătărie.', box: true, m: 16, x: 312, y: 110 }, { k: 'inde', e: '🍽️', x: 312, y: 260, m: 100 }] } },
  { c: 'B', q: { text: '„Mâine urcăm pe munte!”, a strigat Dan din curte. Unde se petrece întâmplarea?', rostit: 'Mâine urcăm pe munte, a strigat Dan din curte. Unde se petrece întâmplarea?', var: ['în curte', 'pe munte'], corect: 'în curte', bine: 'Corect! Muntele este doar pomenit în vorbele lui Dan. El strigă din curte.', rau: 'Dan doar vorbește despre munte. El se află în curte, deci acolo se petrece întâmplarea.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: expresii de timp mai rare. În zori înseamnă dimineața foarte devreme, când abia se luminează. În amurg înseamnă seara, când apune soarele.', s: { obiecte: indiciu('în zori  •  în amurg', '🌅') } },
  { c: 'B', q: { text: 'În amurg, păsările s-au întors la cuiburi. Când se petrece?', rostit: null, var: ['seara', 'dimineața', 'la prânz'], corect: 'seara', bine: 'Bravo! În amurg înseamnă seara, când apune soarele. Și păsările care se întorc la cuib sunt un indiciu.', rau: 'În amurg înseamnă seara, când apune soarele. În zori ar fi fost dimineața.' }, s: { obiecte: indiciu('În amurg, păsările s-au întors la cuiburi.', '🌇') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Harta ne ajută să povestim pe scurt. Ne uităm la căsuțe și spunem, pe rând: cine, unde, când, ce problemă a apărut și cum s-a rezolvat. Încearcă tu cu Sania lui Tudor.', s: { obiecte: HARTA } },
  { c: 'C', poza: 'bucuros', t: 'În prima zi de vacanță, Tudor s-a dat cu sania pe deal, cu Bobi. Sania s-a înfundat într-un troian. Bobi a lătrat, a venit Irina, și au scos-o împreună. Seara au plecat acasă.' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Ai povestit pe scurt, în ordine, cu toate elementele. Nu ai avut nevoie să citești din nou tot textul: ți-a ajuns harta.' },
  { c: 'B', q: { text: 'Ce căsuță a hărții ne spune cum s-a terminat încurcătura?', rostit: null, var: ['rezolvarea', 'problema', 'locul'], corect: 'rezolvarea', bine: 'Corect! Problema este încurcătura, iar rezolvarea ne spune cum au ieșit personajele din ea.', rau: 'Problema este încurcătura. Cum s-a terminat ne spune căsuța rezolvarea.' }, s: { obiecte: cu(HARTA, ['h4', 'h5'], { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum facem harta unui text.', s: { obiecte: [], card: { titlu: '⭐ Harta textului', randuri: ['Harta textului este un organizator grafic, cu titlul în mijloc.', 'În jur: personajele, locul, timpul, problema și rezolvarea.', 'Locul răspunde la unde, timpul la când; amândouă se pot schimba.', 'Indiciile ne arată locul și timpul ascunse: felinarele aprinse arată seara.', 'Cu harta putem povesti pe scurt tot textul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută cuvintele care răspund la întrebările unde și când, sau indiciile din text.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  const TXT = 'În vacanța de vară, Ilinca a mers la bunici, la țară. Într-o dimineață, a găsit în fân un pisoi speriat. L-a dus în bucătărie și i-a dat lapte cald.';
  return [
    // ușor
    b(`${TXT} Unde a găsit Ilinca pisoiul?`, null, 'în fân', ['în bucătărie', 'la școală']),
    b(`${TXT} În ce anotimp se petrece?`, null, 'vara', ['iarna', 'toamna']),
    b('Ce scriem în mijlocul hărții textului?', null, 'titlul', ['problema', 'autorul'], 'Titlul stă în mijloc, iar în jur: personajele, locul, timpul, problema și rezolvarea.'),
    // mediu
    e('Frunzele galbene foșneau sub pașii noștri. În ce anotimp suntem?', null, 'toamna', ['primăvara', 'vara'], 'Frunzele se îngălbenesc și cad toamna.'),
    e('Care expresie arată timpul?', null, 'în zori', ['sub pod', 'lângă râu'], 'Timpul răspunde la întrebarea când.'),
    e(`${TXT} Care este problema din text?`, null, 'pisoiul era speriat', ['Ilinca s-a rătăcit', 'laptele era rece'], 'Problema este încurcătura pe care trebuie s-o rezolve personajul.'),
    // de gândire
    e('„Mâine plecăm la mare!”, a strigat Dan din curte. Unde se petrece întâmplarea?', 'Mâine plecăm la mare, a strigat Dan din curte. Unde se petrece întâmplarea?', 'în curte', ['la mare'], 'Marea este doar pomenită în vorbele lui Dan. El strigă din curte.'),
    e('În ce căsuță a hărții scriem: copiii au scos sania din troian?', null, 'rezolvarea', ['problema', 'timpul'], 'Rezolvarea ne spune cum ies personajele din încurcătură.'),
  ];
}
