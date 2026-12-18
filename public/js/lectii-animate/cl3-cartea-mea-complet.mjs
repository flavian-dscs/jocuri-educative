// Limba și literatura română, clasa a III-a (varianta Completă): proiectul „Cartea mea” și jurnalul clasei – ce este un
// proiect; părțile cărții (prima copertă cu titlul, autorul și ilustrația; cotorul; pagina de titlu; dedicația; paginile
// numerotate; cuprinsul; ultima copertă, cu rânduri despre autor); tema și planul cărții; etapele (plan, ciornă,
// corectare, transcriere, ilustrare, numerotare și cuprins, copertă și legare; cuprinsul abia după numerotare);
// calculăm pagina din cuprins; capcane: numele adevăratului autor, paginile numerotate greșit, datele personale; aplicăm: jurnalul personal și jurnalul
// clasei (data, ce s-a întâmplat, ce am învățat, ce ne-a plăcut, semnătura; timpul trecut, noi; scriem cu respect)
// și lansarea cărții. Varianta De bază: cl3-cartea-mea. Ghicitoare originală, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-cartea-mea-complet', baza: 'cl3-cartea-mea', titlu: 'Proiect: „Cartea mea” și jurnalul clasei', icon: '📔', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-cartea-mea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const COPERTA = [
  { k: 'cop', w: 'Povești din curtea bunicii', box: true, bg: '#fde68a', m: 22, x: 190, y: 90 },
  { k: 'ilu', e: '🏡🐓🌳', x: 190, y: 190, m: 56 },
  { k: 'aut', w: 'de Luca Pavel', box: true, m: 22, x: 190, y: 290 },
  ...coloanaCuv([['l1', '← titlul'], ['l2', '← ilustrația'], ['l3', '← autorul']], 90, { m: 20, bg: '#bfdbfe', x: 490 }, 100),
];
const INTERIOR = coloanaCuv([
  ['i1', 'pagina de titlu: titlul și autorul'],
  ['i2', 'dedicația: Pentru bunica mea'],
  ['i3', 'textele, pe pagini numerotate'],
  ['i4', 'cuprinsul'],
  ['i5', 'ultima copertă: despre autor'],
], 60, { m: 20, bg: '#e0f2fe' }, 66);
const TEXTE = [['Ghicitoarea de pe cer', 3], ['Cocoșul fălos', 4], ['Bunica mea', 6], ['Toamna în livadă', 9]];
const CUPRINS = [
  { k: 'cu0', w: 'Cuprins', m: 28, c: '#fde68a', x: 312, y: 55 },
  ...TEXTE.flatMap(([t, p], i) => [
    { k: `ct${i}`, w: t, box: true, m: 22, x: 250, y: 125 + i * 68 },
    { k: `cp${i}`, w: String(p), box: true, bg: '#bfdbfe', m: 22, x: 500, y: 125 + i * 68 },
  ]),
];
const PLAN = [
  { k: 'pl0', w: 'Tema: Povești din curtea bunicii', m: 22, c: '#fde68a', x: 312, y: 55 },
  ...coloanaCuv([['pl1', '🧩 o ghicitoare'], ['pl2', '📖 o povestire: Cocoșul fălos'], ['pl3', '🖼️ o descriere: Bunica mea'], ['pl4', '🎵 o poezie: Toamna în livadă']], 125, { m: 21, bg: '#fef3c7' }, 68),
];
const GHICITOARE = [
  { k: 'gt', w: 'Ghicitoarea de pe cer', m: 24, c: '#fde68a', x: 312, y: 60 },
  ...coloanaCuv([['g1', 'Sunt alb și moale ca o vată,'], ['g2', 'Plutesc pe cer ziua toată.'], ['g3', 'Când mă supăr, plâng cu stropi.'], ['g4', 'Ce sunt?']], 130, { m: 22 }, 62),
];
const ETAPE = coloanaCuv([
  ['e1', '1. planul'], ['e2', '2. ciorna'], ['e3', '3. corectarea'], ['e4', '4. transcrierea frumoasă'],
  ['e5', '5. ilustrarea'], ['e6', '6. numerotarea și cuprinsul'], ['e7', '7. coperta și legarea'],
], 40, { m: 19, bg: '#bbf7d0' }, 52);
const JURNAL = coloanaCuv([
  ['j1', 'Vineri, 7 martie'],
  ['j2', 'Azi am plantat răsaduri de roșii în grădina școlii.'],
  ['j3', 'Am aflat că roșiile au nevoie de soare și de apă.'],
  ['j4', 'Ne-a plăcut cel mai mult când am udat răsadurile.'],
  ['j5', 'A scris: Tudor'],
], 60, { m: 18 }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi pornim un proiect mare: Cartea mea, o carte scrisă și desenată chiar de tine. Apoi aflăm cum ținem împreună jurnalul clasei.' },
  { c: 'C', poza: 'gandeste', t: 'O carte adevărată? Cu ce începem?' },
  { c: 'B', poza: 'arata', t: 'Un proiect este o lucrare mai mare, făcută în mai multe zile, pas cu pas. La sfârșit avem un rezultat pe care îl arătăm celorlalți: aici, chiar cartea ta.', s: { obiecte: [{ k: 'em', e: '📔✍️🎨', x: 312, y: 170, m: 110 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Să privim o carte. Pe prima copertă stau titlul, numele autorului și o ilustrație. Ilustrația este desenul care arată despre ce este cartea.', s: { obiecte: COPERTA } },
  { c: 'B', poza: 'arata', t: 'Cotorul este partea îngustă a cărții, unde se leagă foile. Pe cotor scriem tot titlul, ca să găsim cartea ușor pe raft.', s: { obiecte: [{ k: 'em', e: '📚', x: 312, y: 140, m: 130 }, { k: 'fr', w: 'cotorul: aici se leagă foile', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'Înăuntru, prima pagină este pagina de titlu: repetăm titlul și autorul. Pe pagina următoare putem scrie o dedicație, adică cui îi dăruim cartea: Pentru bunica mea, care îmi spune povești.', s: { obiecte: cu(INTERIOR, ['i1', 'i2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este dedicația?', rostit: null, var: ['cui dăruim cartea', 'numele cărții', 'lista textelor'], corect: 'cui dăruim cartea', bine: 'Bravo! Dedicația spune pentru cine am scris cartea. Este un gând frumos pentru cineva drag.', rau: 'Numele cărții este titlul, iar lista textelor este cuprinsul. Dedicația spune cui dăruim cartea.' }, s: { obiecte: cu(INTERIOR, 'i2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Paginile sunt numerotate. Cuprinsul arată titlul fiecărui text și pagina la care începe. Prima pagină e pagina de titlu, a doua e dedicația, iar textele încep la pagina a treia.', s: { obiecte: CUPRINS } },
  { c: 'B', q: { text: 'La ce pagină începe „Bunica mea”?', rostit: 'La ce pagină începe textul Bunica mea?', var: [6, 4, 9], corect: 6, bine: 'Corect! Găsim titlul în cuprins și privim numărul din dreapta: pagina șase.', rau: 'Căutăm titlul Bunica mea în cuprins. Numărul din dreapta lui este șase.' }, s: { obiecte: cu(CUPRINS, ['ct2', 'cp2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe ultima copertă scriem câteva rânduri despre autor: ce îi place și de ce a scris cartea. De exemplu: Lui Luca îi plac animalele din curtea bunicii.', s: { obiecte: cu(INTERIOR, 'i5', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum pregătim cartea. Întâi alegem tema, adică subiectul comun al tuturor textelor. Apoi facem planul cărții: lista textelor pe care le vom scrie.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Iată o ghicitoare scrisă de mine, pentru prima pagină. Sunt alb și moale ca o vată, plutesc pe cer ziua toată. Când mă supăr, plâng cu stropi. Ce sunt?', s: { obiecte: GHICITOARE } },
  { c: 'C', poza: 'bucuros', t: 'Norul! Iar când norul plânge, afară plouă.' },
  { c: 'B', poza: 'arata', t: 'Ai ghicit! Acum etapele, ca la un scriitor adevărat. Planul, apoi ciorna, adică prima variantă a textului, apoi corectarea și transcrierea frumoasă. Urmează ilustrarea, numerotarea și cuprinsul, iar la sfârșit coperta și legarea.', s: { obiecte: ETAPE } },
  { c: 'C', poza: 'gandeste', t: 'Pot să fac întâi cuprinsul? Așa știu ce urmează.' },
  { c: 'B', poza: 'arata', t: 'Ca să știi ce urmează, ai deja planul. Cuprinsul îl facem după ce numerotăm paginile. Dacă adaugi un desen pe o pagină nouă, toate numerele se mută, iar cuprinsul făcut devreme ar fi greșit.', s: { obiecte: cu(ETAPE, ['e1', 'e6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce facem după ce transcriem frumos textele?', rostit: null, var: ['le ilustrăm', 'scriem ciorna', 'alegem tema'], corect: 'le ilustrăm', bine: 'Bravo! Desenele vin după ce textul este scris curat, ca să știm cât loc rămâne pe pagină.', rau: 'Tema și ciorna vin la început. După transcriere urmează ilustrarea.' }, s: { obiecte: cu(ETAPE, ['e4', 'e5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Povestirea începe la pagina 4 și are două pagini. La ce pagină începe textul următor?', rostit: 'Povestirea începe la pagina patru și are două pagini. La ce pagină începe textul următor?', var: [6, 5, 7], corect: 6, bine: 'Corect! Povestirea ocupă paginile patru și cinci, deci textul următor începe la pagina șase.', rau: 'Povestirea ocupă pagina patru și pagina cinci. Următoarea pagină liberă este șase.' }, s: { obiecte: cu(CUPRINS, ['cp1', 'cp2'], { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: numele autorului. Autorul este cel care a scris textul. Dacă punem în carte o poezie scrisă de altcineva, scriem sub ea numele adevăratului autor.', s: { obiecte: [{ k: 'em', e: '✍️', x: 312, y: 140, m: 120 }, { k: 'fr', w: 'autorul = cel care a scris textul', box: true, bg: '#fde68a', m: 22, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Vrei să pui în carte o poezie învățată la școală, scrisă de un poet. Ce faci?', rostit: null, var: ['scriu numele poetului', 'scriu numele meu', 'nu scriu niciun nume'], corect: 'scriu numele poetului', bine: 'Bravo! Așa respectăm munca poetului. Numele tău stă doar sub textele scrise de tine.', rau: 'Poezia nu este scrisă de noi. Sub ea scriem numele poetului care a scris-o.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: paginile nenumerotate sau numerotate greșit. Atunci cuprinsul ne trimite la pagina greșită. La sfârșit verificăm: deschidem cartea la fiecare număr din cuprins.', s: { obiecte: CUPRINS } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: datele personale. Despre autor scriem ce îi place, nu adresa, numărul de telefon sau parola de la tabletă.', s: { obiecte: [{ k: 'em', e: '🚫🏠📞', x: 312, y: 170, m: 110 }] } },
  { c: 'B', q: { text: 'Ce NU scriem pe ultima copertă, despre autor?', rostit: 'Ce nu scriem pe ultima copertă, despre autor?', var: ['numărul de telefon', 'ce îi place', 'de ce a scris'], corect: 'numărul de telefon', bine: 'Corect! Telefonul este o informație personală. Rămâne doar în familie.', rau: 'Ce îi place autorului și de ce a scris putem spune. Numărul de telefon este o informație personală.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Al doilea proiect: jurnalul clasei. Un jurnal este un caiet în care scriem, zi de zi, ce trăim. Jurnalul personal e doar al nostru. Jurnalul clasei este al tuturor și îl citesc toți.', s: { obiecte: [{ k: 'em', e: '📓👧🧒👦', x: 312, y: 170, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'O pagină de jurnal are data, ce s-a întâmplat, ce am învățat, ce ne-a plăcut și, jos, semnătura. Scriem la timpul trecut și spunem noi, pentru că povestim despre toată clasa.', s: { obiecte: JURNAL } },
  { c: 'B', q: { text: 'La ce timp scriem ce s-a întâmplat în ziua aceea?', rostit: null, var: ['timpul trecut', 'timpul viitor'], corect: 'timpul trecut', bine: 'Bravo! Am plantat, am aflat, am udat: toate s-au întâmplat deja.', rau: 'Scriem despre ce s-a întâmplat deja, deci la timpul trecut: am plantat, am aflat.' }, s: { obiecte: cu(JURNAL, ['j2', 'j3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să scriu și asta: Andrei a vărsat stropitoarea și toți au râs de el?' },
  { c: 'B', poza: 'arata', t: 'Jurnalul clasei îl citesc toți, așa că scriem cu respect și nu facem de râs pe nimeni. Mai bine scrii: Am udat răsadurile și ne-am distrat împreună.', s: { obiecte: [{ k: 'x1', w: 'Toți au râs de Andrei.', box: true, tai: true, m: 22, x: 312, y: 130 }, { k: 'x2', w: 'Am udat răsadurile și ne-am distrat.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Care propoziție se potrivește în jurnalul clasei?', rostit: null, var: ['Am vizitat o stupină.', 'Mihai e leneș.', 'Adresa mea completă.'], corect: 'Am vizitat o stupină.', bine: 'Corect! Spune ce a făcut clasa, la timpul trecut, cu respect.', rau: 'Nu jignim colegii și nu scriem date personale. Potrivită este: Am vizitat o stupină.' } },
  { c: 'B', poza: 'bucuros', t: 'La final, facem lansarea cărții: o prezentăm colegilor. Spunem titlul și tema, citim textul preferat și mulțumim celor care ne-au ajutat.', s: { obiecte: [{ k: 'em', e: '🎉📔👏', x: 312, y: 170, m: 110 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum facem cartea noastră și jurnalul clasei.', s: { obiecte: [], card: { titlu: '⭐ Cartea mea și jurnalul clasei', randuri: ['Coperta are titlul, autorul și ilustrația. Pe cotor scriem titlul.', 'Înăuntru: pagina de titlu, dedicația, paginile numerotate și cuprinsul.', 'Etapele: plan, ciornă, corectare, transcriere, ilustrare, cuprins, legare.', 'Scriem numele adevăratului autor și nu dăm date personale.', 'Jurnalul clasei: data, ce s-a întâmplat, ce am învățat, semnătura.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O carte are copertă, pagini numerotate și cuprins; jurnalul are dată și semnătură.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Unde scriem titlul ca să găsim cartea pe raft?', null, 'pe cotor', ['pe dedicație', 'în cuprins'], 'Cotorul este partea îngustă unde se leagă foile.'),
    b('Cum se numește desenul de pe copertă?', null, 'ilustrația', ['cuprinsul', 'dedicația']),
    b('Ce scriem la sfârșitul paginii de jurnal?', null, 'semnătura', ['data', 'titlul cărții']),
    // mediu
    e('Pentru mama, care mă încurajează. Ce parte a cărții este?', null, 'dedicația', ['cuprinsul', 'coperta'], 'Dedicația spune cui dăruim cartea.'),
    e('Un text începe la pagina 6 și are 3 pagini. La ce pagină începe textul următor?', 'Un text începe la pagina șase și are trei pagini. La ce pagină începe textul următor?', 9, [8, 10], 'Textul ocupă paginile șase, șapte și opt.'),
    e('Ce facem imediat după ce numerotăm paginile?', null, 'cuprinsul', ['ciorna', 'planul'], 'Cuprinsul se face când paginile au deja numere.'),
    // de gândire
    e('Pui în carte o poezie scrisă de altcineva. Ce scrii sub ea?', null, 'numele autorului', ['numele meu', 'nimic'], 'Respectăm munca autorului și îi scriem numele.'),
    e('Ce NU scriem în jurnalul clasei?', 'Ce nu scriem în jurnalul clasei?', 'vorbe care jignesc', ['ce am învățat', 'data'], 'Jurnalul clasei îl citesc toți: scriem cu respect.'),
  ];
}
