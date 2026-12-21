// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre opinia susținută cu
// exemple din text – ce știm deja (părerea despre personaj, cu „pentru că”); faptul și opinia (faptul se verifică în
// text, opinia este ce crede cineva; „cred că”, „consider că”, „părerea mea este că”, „sunt de acord / nu sunt de
// acord”); mesajul textului (ce ne învață; îl găsim din ce se schimbă de la început la final și de ce; un text poate
// avea mai multe mesaje); argumentul (motivul), dovada (elementul semnificativ din text) și explicația („asta arată
// că”); alegem doar elementele legate de opinie; citatul (cuvintele exacte, între ghilimele) sau dovada spusă cu
// vorbele mele; răspunsul argumentat (opinia, primul argument, al doilea argument, concluzia) și cuvintele de legătură
// („în primul rând”, „în al doilea rând”, „de exemplu”, „deoarece”, „așadar”); capcane (dovada nelegată de opinie,
// citatul schimbat, dovada din viața mea în locul celei din text, alegem doar ce ne convine, respingem opinia altuia
// doar pentru că e diferită); aplicăm: altă opinie despre același text și discuția politicoasă.
// Programa: CS 3.3 „extragerea dintr-un text a unor elemente semnificative pentru a susține o opinie referitoare la
// mesajul citit”. Text original: „Grădina Marei”, de Bipo.
// Variantele De bază și Completă: cl4-opinia-cu-argumente(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-opinia-cu-argumente-integral', baza: 'cl4-opinia-cu-argumente', titlu: 'Îmi susțin părerea cu exemple din text', icon: '📌', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-opinia-cu-argumente'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Fapt și opinie', 'Mesajul textului', 'Argumentul și dovada', 'Citatul', 'Răspunsul argumentat', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const C_A = '#bfdbfe', C_V = '#bbf7d0', C_G = '#fde68a', C_R = '#fecdd3', C_C = '#e0f2fe';
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: C_G });
const cutie = (k, w, x, y, bg = C_G, m = 20, l) => ({ k, w, box: true, bg, m, x, y, ...(l ? { l } : {}) });
const emoji = (e, x = 312, y = 100, m = 90, k = 'em') => ({ k, e, x, y, m });

const titlu = { k: 'tt', w: 'Grădina Marei', x: 312, y: 34, m: 26, c: C_G };
const G1 = [titlu, ...coloanaCuv([
  ['g0', 'În spatele blocului era un colț de pământ uscat, plin de buruieni.'],
  ['g1', 'Mara a smuls buruienile și a semănat floarea-soarelui.'],
  ['g2', 'Vecinii zâmbeau: – Aici n-a crescut nimic de ani de zile!'],
  ['g3', 'Mara a cărat apă în fiecare seară, chiar și când era obosită.'],
], 100, { m: 16 }, 62), emoji('🌱', 312, 350, 44, 'gs')];
const G2 = [titlu, ...coloanaCuv([
  ['g4', 'După o furtună, tulpinile s-au culcat la pământ.'],
  ['g5', 'Mara le-a legat de bețe, una câte una.'],
  ['g6', 'Atunci, domnul Sandu a adus o stropitoare mare,'],
  ['g7', 'iar gemenii de la parter au adus răsaduri de flori.'],
  ['g8', 'La sfârșitul verii, colțul strălucea de flori galbene.'],
  ['g9', '– E grădina noastră acum, a spus domnul Sandu.'],
], 84, { m: 16 }, 50)];

const TERMENI = coloanaCuv([
  ['m1', '📖 mesajul: ce ne învață textul'],
  ['m2', '💭 opinia: ce cred eu'],
  ['m3', '🧱 argumentul: de ce cred asta'],
  ['m4', '🔎 dovada: elementul din text'],
], 80, { m: 21, bg: C_C }, 76);
const FAPT = [
  cutie('fo1', 'fapt', 160, 60, C_A, 28, 'se verifică în text'),
  cutie('fo2', 'opinie', 464, 60, C_V, 28, 'ce crede cineva'),
  cutie('fo3', 'Mara a semănat floarea-soarelui.', 160, 200, '#fff', 15),
  cutie('fo4', 'Cred că Mara e harnică.', 464, 200, '#fff', 17),
  emoji('✅', 160, 300, 50, 'fo5'), emoji('💭', 464, 300, 50, 'fo6'),
];
const PARERE = coloanaCuv([
  ['pa1', 'Cred că …'],
  ['pa2', 'Consider că …'],
  ['pa3', 'Părerea mea este că …'],
  ['pa4', 'Sunt de acord / Nu sunt de acord cu …'],
], 80, { m: 22, bg: C_V }, 74);
const SCHIMBARE = [
  cutie('sc1', 'la început', 160, 60, C_A, 22), cutie('sc2', 'la final', 464, 60, C_V, 22),
  emoji('🥀', 160, 160, 70, 'sc3'), emoji('🌻', 464, 160, 70, 'sc4'),
  cutie('sc5', 'pământ uscat, buruieni', 160, 260, '#fff', 17), cutie('sc6', 'grădina tuturor', 464, 260, '#fff', 17),
  cutie('sc7', 'Ce s-a schimbat? De ce?', 312, 340, C_G, 20),
];
const ARG = [
  cutie('ar1', 'Opinia: Mara este perseverentă,', 312, 60, C_V, 20),
  cutie('ar2', 'pentru că a cărat apă în fiecare seară.', 312, 150, C_A, 19, 'dovada din text'),
  cutie('ar3', 'Asta arată că nu a renunțat când era obosită.', 312, 250, C_G, 18, 'explicația'),
  cutie('ar4', 'dovada + explicația = argumentul', 312, 340, '#fff', 18),
];
const CITAT = [
  cutie('ct1', 'citatul', 160, 60, C_A, 26, 'exact, între ghilimele'),
  cutie('ct2', 'cu vorbele mele', 464, 60, C_V, 24, 'păstrez sensul'),
  cutie('ct3', '„le-a legat de bețe, una câte una”', 160, 200, '#fff', 15),
  cutie('ct4', 'a sprijinit fiecare floare', 464, 200, '#fff', 17),
  emoji('❝', 160, 300, 50, 'ct5'), emoji('💬', 464, 300, 50, 'ct6'),
];
const STRUCT = coloanaCuv([
  ['st1', '💭 Opinia: Cred că…'],
  ['st2', '1️⃣ În primul rând, … (dovadă + explicație)'],
  ['st3', '2️⃣ În al doilea rând, … (dovadă + explicație)'],
  ['st4', '🏁 Așadar, … (concluzia)'],
], 70, { m: 19, bg: C_C }, 82);
const PLIN = coloanaCuv([
  ['pl1', 'Cred că textul ne învață că perseverența aduce roade.'],
  ['pl2', 'În primul rând, a cărat apă în fiecare seară: n-a renunțat.'],
  ['pl3', 'În al doilea rând, după furtună, a legat florile de bețe.'],
  ['pl4', 'Așadar, colțul uscat a ajuns o grădină datorită ei.'],
], 70, { m: 17, bg: C_V }, 82);
const LEGATURA = [
  cutie('lg0', 'Cuvinte de legătură', 312, 44, C_G, 24),
  cutie('lg1', 'pentru că · deoarece', 160, 140, C_A, 19), cutie('lg2', 'în primul rând', 464, 140, C_A, 19),
  cutie('lg3', 'în al doilea rând', 160, 230, C_A, 19), cutie('lg4', 'de exemplu', 464, 230, C_A, 19),
  cutie('lg5', 'așadar · în concluzie', 312, 320, C_V, 20),
];
const capcana = (e, w, bg = C_R) => [emoji(e, 312, 110, 90, 'cpe'), cutie('cpw', w, 312, 260, bg, 19)];
const DISCUTIE = coloanaCuv([
  ['dc1', 'Sunt de acord cu tine, pentru că …'],
  ['dc2', 'Înțeleg argumentul tău, dar eu observ în text …'],
  ['dc3', 'Ai dreptate, nu m-am gândit la …'],
], 90, { m: 19, bg: C_V }, 90);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre cum spunem ce credem despre un text și cum ne susținem părerea cu dovezi luate chiar din text.', s: { obiecte: [emoji('📌', 312, 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu am o părere despre fiecare carte, dar nu știu cum să le arăt și celorlalți de ce cred asta.' },
  { c: 'B', poza: 'arata', t: 'Te ajută termenii lecției. Mesajul este ce ne învață textul. Opinia este ce crezi tu. Argumentul este motivul pentru care crezi asta. Dovada este elementul din text care sprijină argumentul.', s: { obiecte: TERMENI } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Când spui ce crezi despre un personaj, adaugi pentru că și o faptă din text. Azi mergem mai departe: spunem ce credem despre mesajul întregului text.' },
  { c: 'B', q: { text: 'Care părere despre un personaj are motiv?', var: ['E curajos, pentru că a intrat primul în peșteră.', 'E curajos și gata.', 'E curajos, așa simt.'], corect: 'E curajos, pentru că a intrat primul în peșteră.', bine: 'Corect! Cuvintele pentru că, urmate de o faptă din text, susțin părerea.', rau: 'Și gata sau așa simt nu sunt motive. Motivul vine după pentru că: a intrat primul în peșteră.' } },
  { c: 'B', q: { text: 'Care dintre acestea poate fi o dovadă?', var: ['un rând din text', 'ce cred colegii', 'ce simt eu acum'], corect: 'un rând din text', bine: 'Corect! Dovada se află în text, unde oricine o poate găsi și verifica.', rau: 'Părerile colegilor și ce simțim noi nu sunt în text. Dovada este un element din text, de exemplu un rând.' }, s: { obiecte: cu(TERMENI, 'm4', { lumina: true }) } },

  // Fapt și opinie
  { cap: 2, c: 'B', poza: 'arata', t: 'Ascultă un text scris de mine, Grădina Marei. În spatele blocului era un colț de pământ uscat, plin de buruieni. Mara a smuls buruienile și a semănat floarea-soarelui. Vecinii zâmbeau: Aici n-a crescut nimic de ani de zile! Mara a cărat apă în fiecare seară, chiar și când era obosită.', s: { obiecte: G1 } },
  { c: 'B', poza: 'arata', t: 'După o furtună, tulpinile s-au culcat la pământ. Mara le-a legat de bețe, una câte una. Atunci, domnul Sandu a adus o stropitoare mare, iar gemenii de la parter au adus răsaduri de flori. La sfârșitul verii, colțul strălucea de flori galbene. E grădina noastră acum, a spus domnul Sandu.', s: { obiecte: G2 } },
  { c: 'B', poza: 'arata', t: 'Acum deosebim faptul de opinie. Faptul este ce s-a întâmplat și îl putem verifica în text: Mara a semănat floarea-soarelui. Opinia este ce crede cineva: cred că Mara e harnică. Altcineva ar putea crede altceva.', s: { obiecte: FAPT } },
  { c: 'B', q: { text: 'Care este un fapt din text?', var: ['Mara a legat florile de bețe.', 'Mara e cea mai harnică fată.', 'Floarea-soarelui e cea mai frumoasă floare.'], corect: 'Mara a legat florile de bețe.', bine: 'Bravo! Asta s-a întâmplat și scrie în text. Celelalte sunt păreri.', rau: 'Cea mai harnică și cea mai frumoasă sunt păreri. Faptul se verifică în text: Mara a legat florile de bețe.' }, s: { obiecte: lumina(G2, 'g5') } },
  { c: 'B', poza: 'arata', t: 'Opinia începe adesea cu cuvinte ca acestea: cred că, consider că, părerea mea este că. Când răspundem la părerea altcuiva, spunem: sunt de acord sau nu sunt de acord.', s: { obiecte: PARERE } },
  { c: 'B', q: { text: 'Care propoziție exprimă o opinie?', var: ['Consider că vecinii au învățat ceva.', 'Domnul Sandu a adus o stropitoare.', 'Gemenii au adus răsaduri.'], corect: 'Consider că vecinii au învățat ceva.', bine: 'Corect! Cuvintele consider că arată că e o părere.', rau: 'Stropitoarea și răsadurile sunt fapte din text. Consider că vecinii au învățat ceva este o opinie.' }, s: { obiecte: PARERE } },

  // Mesajul textului
  { cap: 3, c: 'B', poza: 'arata', t: 'Mesajul este ce ne învață textul. Ca să-l găsim, ne întrebăm: ce s-a schimbat de la început până la final și de ce? La început, un colț uscat. La final, o grădină a tuturor.', s: { obiecte: SCHIMBARE } },
  { c: 'B', q: { text: 'De ce s-a schimbat colțul de pământ?', var: ['Mara a muncit și nu a renunțat', 'a plouat mult', 'vecinii au plecat'], corect: 'Mara a muncit și nu a renunțat', bine: 'Bravo! Schimbarea vine din munca răbdătoare a Marei.', rau: 'Textul nu spune că a plouat mult. Mara a smuls buruienile, a udat și a legat florile: munca ei a schimbat colțul.' }, s: { obiecte: SCHIMBARE } },
  { c: 'B', q: { text: 'Ce mesaj are, probabil, textul?', var: ['perseverența aduce roade', 'buruienile sunt urâte', 'furtunile sunt periculoase'], corect: 'perseverența aduce roade', bine: 'Corect! A continua când e greu se numește perseverență. Ea a adus florile.', rau: 'Buruienile și furtuna sunt doar amănunte. Mesajul vine din schimbare: perseverența aduce roade.' } },
  { c: 'B', poza: 'arata', t: 'Un text poate avea mai multe mesaje. Uită-te la final: vecinii vin să ajute, iar grădina devine a tuturor. Alt mesaj ar fi: un exemplu bun îi molipsește și pe ceilalți.', s: { obiecte: lumina(G2, ['g6', 'g7', 'g9']) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci care mesaj e cel bun?' },
  { c: 'B', poza: 'arata', t: 'Pot fi bune amândouă! Contează să-ți poți susține opinia cu dovezi din text. Hai să vedem cum.' },

  // Argumentul și dovada
  { cap: 4, c: 'B', poza: 'arata', t: 'Pornim de la opinie: Mara este perseverentă. Adăugăm dovada din text: a cărat apă în fiecare seară. Apoi o explicăm: asta arată că nu a renunțat nici când era obosită. Dovada și explicația formează împreună argumentul.', s: { obiecte: ARG } },
  { c: 'B', q: { text: 'Ce urmează după dovada din text, ca argumentul să fie complet?', var: ['explicația ei', 'altă poveste', 'titlul textului'], corect: 'explicația ei', bine: 'Corect! Explicația arată legătura dintre dovadă și opinie, cu cuvintele asta arată că.', rau: 'După dovadă vine explicația: asta arată că. Ea leagă dovada de opinia noastră.' }, s: { obiecte: cu(ARG, 'ar3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Din text alegem doar elementele semnificative, adică cele care chiar sprijină opinia noastră: o faptă, o vorbă sau o întâmplare. Nu orice rând e o dovadă bună.', s: { obiecte: G1 } },
  { c: 'B', q: { text: 'Care rând sprijină opinia: Mara este perseverentă?', var: ['Mara le-a legat de bețe, una câte una.', 'Domnul Sandu a adus o stropitoare.', 'Colțul era în spatele blocului.'], corect: 'Mara le-a legat de bețe, una câte una.', bine: 'Bravo! După furtună, Mara n-a renunțat: a ridicat fiecare floare.', rau: 'Stropitoarea e fapta domnului Sandu, iar locul colțului nu spune nimic despre Mara. Florile legate una câte una arată perseverența.' }, s: { obiecte: lumina(G2, ['g4', 'g5']) } },
  { c: 'B', q: { text: 'Care rând sprijină opinia: exemplul Marei i-a molipsit pe vecini?', var: ['domnul Sandu a adus o stropitoare', 'vecinii zâmbeau', 'pământul era uscat'], corect: 'domnul Sandu a adus o stropitoare', bine: 'Corect! După ce au văzut munca Marei, vecinii au venit să ajute.', rau: 'La început vecinii zâmbeau neîncrezători. Stropitoarea domnului Sandu arată că exemplul Marei i-a pornit și pe ei.' }, s: { obiecte: lumina(G2, ['g6', 'g7']) } },

  // Citatul
  { cap: 5, c: 'B', poza: 'arata', t: 'Dovada o poți spune exact, ca în text. Atunci faci un citat, pe care în scris îl pui între ghilimele. Sau o poți spune cu vorbele tale, dacă păstrezi sensul textului.', s: { obiecte: CITAT } },
  { c: 'B', q: { text: 'Textul spune: „Mara a cărat apă în fiecare seară.” Care citat redă exact textul?', rostit: 'Textul spune: Mara a cărat apă în fiecare seară. Care citat redă exact textul?', var: ['a cărat apă în fiecare seară', 'a cărat apă uneori', 'a cărat apă toată ziua'], corect: 'a cărat apă în fiecare seară', bine: 'Corect! Citatul păstrează fiecare cuvânt. Uneori sau toată ziua schimbă sensul.', rau: 'Un citat nu schimbă niciun cuvânt. Textul spune: a cărat apă în fiecare seară.' }, s: { obiecte: lumina(G1, 'g3') } },
  { c: 'B', q: { text: 'Cum scriem un citat?', var: ['exact, între ghilimele', 'cu vorbele mele, fără ghilimele', 'cu litere mari'], corect: 'exact, între ghilimele', bine: 'Bravo! Ghilimelele arată că sunt chiar cuvintele textului.', rau: 'Cu vorbele mele spun dovada fără ghilimele. Citatul este exact și stă între ghilimele.' }, s: { obiecte: cu(CITAT, 'ct1', { lumina: true }) } },

  // Răspunsul argumentat
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum construim un răspuns argumentat. Are patru părți: opinia, primul argument, al doilea argument și concluzia. Fiecare argument are dovada lui din text și explicația.', s: { obiecte: STRUCT } },
  { c: 'B', poza: 'arata', t: 'Ascultă un răspuns întreg. Cred că textul ne învață că perseverența aduce roade. În primul rând, Mara a cărat apă în fiecare seară, chiar și obosită. Asta arată că n-a renunțat. În al doilea rând, după furtună, a legat florile de bețe, una câte una. Așadar, colțul uscat a ajuns o grădină datorită perseverenței ei.', s: { obiecte: PLIN } },
  { c: 'B', poza: 'arata', t: 'Cuvintele pentru că, deoarece, în primul rând, în al doilea rând, de exemplu și așadar leagă părțile răspunsului. Se numesc cuvinte de legătură și îl ajută pe cel care ascultă să urmărească ideile.', s: { obiecte: LEGATURA } },
  { c: 'B', q: { text: 'Ce parte a răspunsului începe cu cuvântul „așadar”?', rostit: 'Ce parte a răspunsului începe cu cuvântul așadar?', var: ['concluzia', 'opinia', 'primul argument'], corect: 'concluzia', bine: 'Corect! Așadar anunță concluzia, ideea care strânge argumentele la un loc.', rau: 'Opinia începe cu cred că, argumentele cu în primul rând și în al doilea rând. Așadar anunță concluzia.' }, s: { obiecte: cu(STRUCT, 'st4', { lumina: true }) } },
  { c: 'B', q: { text: 'În ce ordine spunem părțile răspunsului argumentat?', var: ['opinia, argumentele, concluzia', 'concluzia, opinia, argumentele', 'argumentele, opinia, titlul'], corect: 'opinia, argumentele, concluzia', bine: 'Bravo! Întâi spunem ce credem, apoi de ce, iar la final strângem totul.', rau: 'Începem cu opinia, continuăm cu argumentele și încheiem cu concluzia.' }, s: { obiecte: STRUCT } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă scriu răspunsul în caiet?' },
  { c: 'B', poza: 'arata', t: 'Scrii la fel: opinia, argumentele și concluzia, legate cu aceste cuvinte. Citatele le pui între ghilimele, iar la final recitești ca să verifici că fiecare dovadă chiar se găsește în text.', s: { obiecte: PLIN } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: dovada nelegată de opinie. Rândul despre colțul din spatele blocului ne spune un fapt adevărat, dar nu arată nici perseverența Marei, nici ajutorul vecinilor.', s: { obiecte: capcana('🔍', 'Colțul era în spatele blocului.') } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: citatul schimbat. Dacă scrii între ghilimele că Mara a udat florile toată ziua, ai schimbat textul. Textul spune în fiecare seară. Un citat greșit slăbește tot argumentul.', s: { obiecte: capcana('✏️', '„a udat florile toată ziua”') } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: dovada din viața mea în locul celei din text. Propoziția și eu am plantat flori cu bunica spune o amintire frumoasă, dar opinia despre mesaj o susținem cu elemente din text.', s: { obiecte: capcana('👵', 'Și eu am plantat flori cu bunica.', C_G) } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: alegem doar ce ne convine. Dacă spui că vecinii n-au crezut deloc în Mara, pentru că zâmbeau, uiți finalul: au venit să ajute. Citim tot textul înainte să ne formăm opinia.', s: { obiecte: lumina(G2, ['g6', 'g7']) } },
  { c: 'B', q: { text: 'Opinia lui Dan: vecinii nu au ajutat-o deloc pe Mara. Ce parte din text îl contrazice?', var: ['domnul Sandu a adus o stropitoare', 'vecinii zâmbeau', 'pământul era uscat'], corect: 'domnul Sandu a adus o stropitoare', bine: 'Bravo! Stropitoarea și răsadurile arată că vecinii au ajutat. Dan a uitat finalul.', rau: 'Zâmbetul de la început nu e totul. Domnul Sandu a adus o stropitoare: asta contrazice opinia lui Dan.' }, s: { obiecte: lumina(G2, ['g6', 'g7']) } },
  { c: 'B', poza: 'gandeste', t: 'A cincea capcană: respingem o opinie doar pentru că e diferită de a noastră. Dacă un coleg își susține opinia cu dovezi din text, îl ascultăm cu respect.', s: { obiecte: DISCUTIE } },

  // Aplicăm
  { cap: 8, c: 'C', poza: 'bucuros', t: 'Încerc eu altă opinie! Cred că textul ne învață că un exemplu bun îi molipsește pe ceilalți. În primul rând, domnul Sandu a adus o stropitoare. În al doilea rând, gemenii au adus răsaduri. Așadar, munca Marei i-a pornit pe toți.', s: { obiecte: lumina(G2, ['g6', 'g7']) } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai opinia, două dovezi din text și concluzia. Pentru un argument și mai bun, adaugă explicația: asta arată că vecinii au început să creadă în grădină.' },
  { c: 'B', q: { text: 'Ce dovadă din text arată că grădina a devenit a tuturor?', var: ['„E grădina noastră acum”', '„Aici n-a crescut nimic”', 'pământul plin de buruieni'], corect: '„E grădina noastră acum”', rostit: 'Ce dovadă din text arată că grădina a devenit a tuturor?', bine: 'Corect! Cuvântul noastră arată că grădina e acum a tuturor.', rau: 'Celelalte dovezi sunt de la început. Vorbele domnului Sandu, e grădina noastră acum, arată că grădina e a tuturor.' }, s: { obiecte: lumina(G2, 'g9') } },
  { c: 'B', q: { text: 'Un coleg are altă opinie, susținută cu dovezi din text. Ce îi spui?', var: ['Înțeleg argumentul tău, dar eu observ în text altceva.', 'Nu ai dreptate și gata.', 'Opinia ta nu contează.'], corect: 'Înțeleg argumentul tău, dar eu observ în text altceva.', bine: 'Bravo! Așa discutăm politicos, cu argumente, nu cu supărare.', rau: 'Și gata nu e un argument, iar fiecare opinie contează. Spunem politicos: înțeleg argumentul tău, dar eu observ în text altceva.' }, s: { obiecte: DISCUTIE } },
  { c: 'B', q: { text: '„Lupul a ajutat un iepure, dar apoi a furat mâncarea tuturor.” Radu spune că lupul e bun, pentru că a ajutat iepurele. Ce a greșit Radu?', rostit: 'Lupul a ajutat un iepure, dar apoi a furat mâncarea tuturor. Radu spune că lupul e bun, pentru că a ajutat iepurele. Ce a greșit Radu?', var: ['a ales doar ce-i convine', 'a citat greșit', 'nu are o opinie'], corect: 'a ales doar ce-i convine', bine: 'Corect! A uitat partea a doua a textului.', rau: 'Radu are o opinie, dar a ales doar fapta bună și a uitat furtul. A ales doar ce-i convine.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Faptul se verifică în text; opinia este ce crede cineva.', 'Mesajul: ce ne învață textul. Îl aflu din ce se schimbă.', 'Argumentul: dovada din text și explicația ei.', 'Aleg doar dovezile legate de opinia mea.', 'Citatul: cuvintele exacte, între ghilimele.', 'Răspunsul: opinia, argumentele, concluzia.', 'Citesc tot textul și ascult alte opinii.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Opinia: ce cred eu.', 'Argumentul: motivul, sprijinit pe o dovadă.', 'Citatul: cuvintele exacte din text.', 'Concluzia: ideea care strânge argumentele.', 'Perseverența: a continua când e greu.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Faptul este ce s-a întâmplat și se verifică în text. Opinia este ce crede cineva („cred că”, „consider că”).',
    'Mesajul este ce ne învață textul. Îl găsim întrebându-ne ce s-a schimbat de la început la final și de ce.',
    'Un text poate avea mai multe mesaje; contează să-mi susțin opinia cu dovezi din text.',
    'Argumentul = dovada din text (o faptă, o vorbă, o întâmplare) + explicația ei („asta arată că…”).',
    'Aleg doar elementele semnificative, legate de opinia mea.',
    'Citatul redă exact cuvintele din text și se scrie între ghilimele. Pot spune dovada și cu vorbele mele, păstrând sensul.',
    'Răspunsul argumentat: opinia, primul argument, al doilea argument, concluzia („în primul rând”, „în al doilea rând”, „așadar”).',
    'Citesc tot textul înainte să-mi formez opinia și ascult cu respect opiniile diferite.',
  ],
  cuvinte: [
    { cuvant: 'opinie', sens: 'ce crede cineva despre ceva' },
    { cuvant: 'argument', sens: 'motivul opiniei, sprijinit pe o dovadă' },
    { cuvant: 'dovadă', sens: 'elementul din text care sprijină argumentul' },
    { cuvant: 'citat', sens: 'cuvintele exacte din text, între ghilimele' },
    { cuvant: 'concluzie', sens: 'ideea de la final, care strânge argumentele' },
    { cuvant: 'perseverență', sens: 'a continua când e greu' },
  ],
  intrebari: [
    { q: 'Este fapt sau opinie: „Cred că Mara e cea mai harnică fată din bloc.”?', r: 'opinie (începe cu „cred că”, nu se poate verifica în text)' },
    { q: 'Din ce două părți este format un argument?', r: 'dovada din text și explicația ei' },
    { q: 'Care sunt cele patru părți ale unui răspuns argumentat?', r: 'opinia, primul argument, al doilea argument, concluzia' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Argumentul are o dovadă din text și explicația ei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este mesajul unui text?', null, 'ce ne învață textul', ['primul cuvânt', 'numele autorului'], 'Mesajul îl aflăm din ce se schimbă până la final.'),
    e('Care propoziție este o opinie?', null, 'Cred că povestea e amuzantă.', ['Câinele a lătrat.', 'Ana a plecat la școală.'], 'Opinia arată ce crede cineva.'),
    e('Cum scriem un citat?', null, 'exact, între ghilimele', ['cu vorbele mele', 'cu litere mari'], 'Citatul păstrează fiecare cuvânt din text.'),
    e('Unde găsim dovada pentru opinia despre un text?', null, 'în text', ['în altă carte', 'în ce cred colegii']),
    // mediu
    e('Ce formează împreună un argument?', null, 'dovada și explicația ei', ['doar titlul', 'o părere fără motiv']),
    e('Cu ce cuvânt începe, de obicei, concluzia?', null, 'așadar', ['deodată', 'în primul rând'], 'Concluzia strânge argumentele la un loc.'),
    e('Opinia: bunicul din poveste e răbdător. Ce dovadă o susține?', null, 'i-a arătat de zece ori nodul', ['are o barbă albă', 'locuiește la țară'], 'Alegem dovada legată de opinie.'),
    e('Textul spune: Maria a citit două cărți. Care citat este exact?', null, 'a citit două cărți', ['a citit multe cărți', 'a citit trei cărți']),
    e('Ce cuvinte arată primul argument?', null, 'în primul rând', ['așadar', 'a fost odată'], 'Argumentele se leagă cu în primul rând, în al doilea rând.'),
    // de gândire
    e('Cum găsim mesajul unui text?', null, 'ne întrebăm ce s-a schimbat și de ce', ['citim doar titlul', 'numărăm personajele']),
    e('Radu spune că lupul e bun, pentru că la început a ajutat un iepure. Dar la final lupul fură mâncarea tuturor. În ce capcană a căzut Radu?', null, 'a ales doar ce-i convine', ['a citat greșit', 'nu are o opinie'], 'Citim tot textul înainte să ne formăm opinia.'),
    e('Ana își susține opinia despre text cu o amintire din vacanța ei. Ce lipsește?', null, 'o dovadă din text', ['o amintire', 'o opinie'], 'Opinia despre mesaj se susține cu elemente din text.'),
    e('Colegul are altă opinie, susținută cu dovezi din text. Ce faci?', null, 'îl ascult și compar dovezile', ['râd de el', 'îl întrerup'], 'Pot exista opinii diferite, fiecare cu dovezile ei.'),
    e('Care este o dovadă bună pentru opinia: personajul e generos?', null, 'și-a împărțit gustarea cu toți', ['are un ghiozdan nou', 'locuiește lângă parc'], 'Dovada trebuie să fie legată de opinie.'),
  ];
}
