// Limba și literatura română, clasa a III-a: proiectul „Cartea mea” – părțile cărții (coperta cu titlu, autor și
// ilustrație, pagini numerotate, cuprins, câteva rânduri despre autor), ce texte punem (descriere, povestire,
// poezie, ghicitori) și pașii (plan, ciornă, corectare, transcriere, ilustrare, cuprins, legare); jurnalul clasei
// (data, ce s-a întâmplat, ce am învățat, semnătura; scris citeț, cu respect, fără date personale). Poezie originală. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-cartea-mea', titlu: 'Proiect: „Cartea mea” și jurnalul clasei', icon: '📔', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-cartea-mea'] };
export const CAPITOLE = ['Pornim', 'Părțile cărții', 'Pas cu pas', 'Jurnalul clasei', 'Regula'];

const COPERTA = [
  { k: 'cop', w: 'Anotimpurile mele', box: true, bg: '#fde68a', m: 30, x: 200, y: 90 },
  { k: 'ilu', e: '🍂🌸☀️❄️', x: 200, y: 190, m: 50 },
  { k: 'aut', w: 'de Ioana Pop', box: true, m: 22, x: 200, y: 290 },
  ...coloanaCuv([['l1', '← titlul'], ['l2', '← ilustrația'], ['l3', '← autorul']], 90, { m: 20, bg: '#bfdbfe', x: 470 }, 100),
];
const CUPRINS = [
  { k: 'cu0', w: 'Cuprins', m: 28, c: '#fde68a', x: 312, y: 60 },
  ...[['Ghicitoarea norului', 2], ['Bunicul meu', 3], ['Aventura zmeului', 5], ['Toamna pictoriță', 7]].flatMap(([t, p], i) => [
    { k: `ct${i}`, w: t, box: true, m: 22, x: 250, y: 130 + i * 68 },
    { k: `cp${i}`, w: String(p), box: true, bg: '#bfdbfe', m: 22, x: 500, y: 130 + i * 68 },
  ]),
];
const PASI_PROIECT = coloanaCuv([['s1', 'Plan → ciornă'], ['s2', 'Corectăm textele'], ['s3', 'Transcriem frumos'], ['s4', 'Ilustrăm'], ['s5', 'Numerotăm, facem cuprinsul'], ['s6', 'Coperta și legăm cartea']], 45, { m: 20, bg: '#bbf7d0' }, 63);
const POEZIE = coloanaCuv([
  ['v1', 'Toamna vine cu pensule-n mână,'],
  ['v2', 'Pictează frunze-n curte și-n grădină.'],
  ['v3', 'Vântul le strânge, le duce departe,'],
  ['v4', 'Iar eu păstrez una, ca semn, într-o carte.'],
], 90, { m: 21 }, 70);
const JURNAL = coloanaCuv([
  ['j1', 'Luni, 14 octombrie'],
  ['j2', 'Azi am vizitat muzeul satului.'],
  ['j3', 'Am aflat cum se țesea pânza la război.'],
  ['j4', 'Ne-a plăcut cel mai mult casa de lemn.'],
  ['j5', 'A scris: Ana'],
], 55, { m: 20 }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi devii autor! Pornim un proiect: Cartea mea, o carte scrisă și desenată chiar de tine. Și aflăm cum ținem împreună jurnalul clasei.' },
  { c: 'C', poza: 'gandeste', t: 'O carte scrisă de mine? Cu copertă și tot?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cu copertă și tot! Pe copertă scriem titlul mare, numele autorului și facem o ilustrație care arată despre ce e cartea.', s: { obiecte: COPERTA } },
  { c: 'B', poza: 'arata', t: 'Înăuntru, paginile sunt numerotate. Pe ultima copertă scriem câteva rânduri despre autor: ce îi place și de ce a scris cartea. Doar lucruri frumoase, fără adresă sau telefon.', s: { obiecte: [{ k: 'em', e: '📖✍️', x: 312, y: 130, m: 110 }, { k: 'fr', w: 'Autoarei îi plac anotimpurile și desenul.', box: true, m: 20, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Unde scriem titlul și numele autorului?', var: ['pe copertă', 'pe ultima pagină', 'în cuprins'], corect: 'pe copertă', bine: 'Bravo! Coperta ne spune din prima privire ce carte ținem în mână.', rau: 'Titlul și autorul stau pe copertă, unde se văd primele.' }, s: { obiecte: cu(COPERTA, ['cop', 'aut'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cuprinsul arată ce texte are cartea și la ce pagină începe fiecare. Îl punem la început sau la sfârșit.', s: { obiecte: CUPRINS } },
  { c: 'B', q: { text: 'La ce pagină găsim „Bunicul meu”?', rostit: 'La ce pagină găsim textul Bunicul meu?', var: [3, 2, 5], corect: 3, bine: 'Corect! Cuprinsul ne trimite la pagina trei.', rau: 'Căutăm titlul în cuprins și privim numărul din dreapta: pagina trei.' }, s: { obiecte: cu(CUPRINS, ['ct1', 'cp1'], { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ce punem în carte? Texte scrise de noi: o descriere, o povestire, o poezie, câteva ghicitori. Putem alege o singură temă, de exemplu: Anotimpurile mele sau Animalele pe care le iubesc.', s: { obiecte: [{ k: 'em', e: '🖊️📜🧩🎨', x: 312, y: 200, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Lucrăm pas cu pas. Facem planul și ciorna. Corectăm. Transcriem frumos. Ilustrăm. Numerotăm paginile și facem cuprinsul. La sfârșit, coperta și legăm cartea.', s: { obiecte: PASI_PROIECT } },
  { c: 'B', q: { text: 'Ce facem după ce scriem ciorna?', var: ['corectăm textul', 'legăm cartea', 'facem coperta'], corect: 'corectăm textul', bine: 'Bravo! Întâi îndreptăm greșelile, apoi transcriem frumos.', rau: 'După ciornă urmează corectarea. Abia apoi transcriem și legăm.' }, s: { obiecte: cu(PASI_PROIECT, 's2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu am scris deja o poezie pentru cartea mea! Toamna vine cu pensule-n mână, pictează frunze-n curte și-n grădină. Vântul le strânge, le duce departe, iar eu păstrez una, ca semn, într-o carte.', s: { obiecte: POEZIE } },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Poezia ta poate fi pagina a șaptea, cu titlul Toamna pictoriță. Desenează lângă ea frunze colorate și o carte cu un semn de frunză.', s: { obiecte: cu(POEZIE, 'v4', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Jurnalul clasei este un caiet al tuturor. În fiecare zi, alt copil scrie o pagină: data, ce s-a întâmplat important, ce am învățat și ce ne-a plăcut. Jos semnează.', s: { obiecte: JURNAL } },
  { c: 'B', q: { text: 'Ce scriem primul pe pagina de jurnal?', var: ['data', 'semnătura', 'un desen'], corect: 'data', bine: 'Corect! Data ne spune, peste ani, când s-a întâmplat.', rau: 'Pagina de jurnal începe cu data.' }, s: { obiecte: cu(JURNAL, 'j1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Jurnalul are reguli. Scriem citeț și îngrijit. Scriem cu respect despre toți colegii. Nu punem date personale, cum ar fi adresa sau telefonul, și nici vorbe urâte.', s: { obiecte: coloanaCuv([['r1', 'citeț și îngrijit'], ['r2', 'cu respect pentru toți'], ['r3', 'fără date personale']], 120, { m: 26, bg: '#bbf7d0' }, 90) } },
  { c: 'B', q: { text: 'Ce NU scriem în jurnalul clasei?', rostit: 'Ce nu scriem în jurnalul clasei?', var: ['adresa unui coleg', 'ce am învățat', 'data'], corect: 'adresa unui coleg', bine: 'Bravo! Adresa este o informație personală și rămâne în familie.', rau: 'Adresa unui coleg este o informație personală. Nu o scriem în jurnal.' } },
  { c: 'C', poza: 'bucuros', t: 'Iar la sfârșitul anului citim tot jurnalul și ne amintim toate zilele frumoase!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem cartea noastră și jurnalul clasei.', s: { obiecte: [], card: { titlu: '⭐ Cartea mea și jurnalul', randuri: ['Coperta: titlul, autorul, ilustrația. Înăuntru: pagini numerotate și cuprins.', 'Pașii: plan, ciornă, corectare, transcriere, ilustrare, legare.', 'Jurnalul clasei: data, ce s-a întâmplat, ce am învățat, semnătura.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O carte are copertă, pagini numerotate și cuprins; jurnalul are dată și semnătură.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce arată cuprinsul?', null, 'titlurile și paginile', ['prețul cărții', 'adresa autorului']),
    e('Ce facem înainte să transcriem frumos?', null, 'corectăm ciorna', ['legăm cartea', 'facem cuprinsul']),
    e('Cine este autorul cărții tale?', null, 'eu', ['bibliotecara', 'tipografia'], 'Tu ai scris-o și ai desenat-o, deci numele tău stă pe copertă.'),
    e('Ce punem pe copertă?', null, 'titlul și autorul', ['cuprinsul', 'numărul paginii']),
    e('Ce scriem la începutul paginii de jurnal?', null, 'data', ['semnătura', 'cuprinsul']),
    e('Cum scriem în jurnalul clasei?', null, 'citeț, cu respect', ['în grabă', 'cu vorbe urâte']),
  ];
}
