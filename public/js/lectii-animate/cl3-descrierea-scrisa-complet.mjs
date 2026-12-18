// Limba și literatura română, clasa a III-a (varianta Completă): scriem o scurtă descriere a unui lucru din mediul
// apropiat pornind de la întrebări de sprijin („Cum este guma? La ce folosește?”) – întrebarea „Cum este?” împărțită
// în formă, mărime, culoare, material; observăm cu toate simțurile; ciorna cu cuvinte-cheie; cele trei părți
// (introducerea, cuprinsul, încheierea), întâi întregul, apoi părțile; însușiri precise, comparații cu „ca” și
// „cât”; legăm propozițiile (iar), fără să repetăm „are”; capcane: lista seacă, sărim de la una la alta, povestim
// în loc să descriem; aplicăm: castanul din curtea școlii; revizuim textul. Varianta De bază: cl3-descrierea-scrisa.
// Texte originale: „Ajutorul din penar” și „Prietenul bătrân al școlii”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-descrierea-scrisa-complet', baza: 'cl3-descrierea-scrisa', titlu: 'Scriem o descriere pornind de la întrebări', icon: '🖊️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-descrierea-scrisa'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const INTREBARI = coloanaCuv([
  ['i1', 'Ce este și unde se află?'],
  ['i2', 'Cum este?'],
  ['i3', 'Ce părți are?'],
  ['i4', 'La ce folosește?'],
  ['i5', 'Ce simt pentru el?'],
], 60, { m: 24, bg: '#fde68a' }, 72);
const CUM = [
  { k: 'i2', w: 'Cum este?', box: true, bg: '#fde68a', m: 28, x: 312, y: 55 },
  { k: 'c1', e: '🔷', l: 'forma', x: 100, y: 190, m: 60 },
  { k: 'c2', e: '📏', l: 'mărimea', x: 241, y: 190, m: 60 },
  { k: 'c3', e: '🎨', l: 'culoarea', x: 383, y: 190, m: 60 },
  { k: 'c4', e: '🧱', l: 'materialul', x: 524, y: 190, m: 60 },
  { k: 'c5', w: 'dreptunghiulară • cât degetul mic • roz • din cauciuc', m: 17, x: 312, y: 320 },
];
const SIMTURI = [
  { k: 'z0', w: 'Observăm cu toate simțurile', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 50 },
  { k: 'z1', e: '👁️', l: 'văd: roz și albastră', x: 110, y: 200, m: 70 },
  { k: 'z2', e: '✋', l: 'pipăi: moale', x: 312, y: 200, m: 70 },
  { k: 'z3', e: '👃', l: 'miros: a căpșuni', x: 514, y: 200, m: 70 },
];
const INT_C = ['Ce este, unde?', 'Cum este?', 'Simțurile', 'Ce părți are?', 'La ce folosește?', 'Ce simt?'];
const CHEI_C = ['guma mea, în penar', 'dreptunghiulară, cât degetul mic', 'moale, miroase a căpșuni', 'o parte roz, una albastră', 'șterg greșelile', 'o păstrez cu grijă'];
const CIORNA = [
  ...INT_C.map((w, i) => ({ k: `q${i}`, w, box: true, bg: '#fde68a', m: 17, x: 130, y: 45 + i * 63 })),
  ...CHEI_C.map((w, i) => ({ k: `k${i}`, w, box: true, m: 17, x: 420, y: 45 + i * 63 })),
];
const PARTI = [
  { k: 'p1', w: 'Introducerea: ce descriem și unde se află', box: true, bg: '#bfdbfe', m: 21, x: 312, y: 70 },
  { k: 'p2', w: 'Cuprinsul: cum este, ce părți are, la ce folosește', box: true, bg: '#fde68a', m: 21, x: 312, y: 190 },
  { k: 'p3', w: 'Încheierea: ce simțim pentru el', box: true, bg: '#bbf7d0', m: 21, x: 312, y: 310 },
];
const TEXT = [
  { k: 'tt', w: 'Ajutorul din penar', x: 312, y: 32, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['t1', 'Guma mea de șters stă mereu în penar, lângă creioane.'],
    ['t2', 'E dreptunghiulară, cât degetul meu mic, și moale ca plastilina.'],
    ['t3', 'O parte e roz, pentru creion, iar cealaltă e albastră, pentru pix.'],
    ['t4', 'Când o duc la nas, miroase a căpșuni.'],
    ['t5', 'Cu ea șterg greșelile, iar foaia rămâne curată.'],
    ['t6', 'O păstrez cu grijă, pentru că mă ajută în fiecare zi.'],
  ], 85, { m: 16 }, 55),
];
const text = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const CASTAN = [
  { k: 'ct', w: 'Prietenul bătrân al școlii', x: 312, y: 32, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['a1', 'Castanul din curtea școlii e cel mai înalt copac de acolo.'],
    ['a2', 'Trunchiul lui e gros, aspru și cafeniu.'],
    ['a3', 'Frunzele mari seamănă cu niște palme deschise.'],
    ['a4', 'Toamna, din coji țepoase cad castane lucioase.'],
    ['a5', 'Vara, la umbra lui ne jucăm în pauze.'],
    ['a6', 'Îl iubesc, pentru că e ca un prieten bătrân al școlii.'],
  ], 85, { m: 16, bg: '#e0f2fe' }, 55),
];
const castan = (chei) => cu(CASTAN, chei, { lumina: true, bg: '#fde68a' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi scriem descrierea unui lucru din jurul nostru. Ne ajută întrebările de sprijin: sunt ca niște trepte pe care urcăm pas cu pas.' },
  { c: 'C', poza: 'gandeste', t: 'Ce lucru descriem? În jurul meu sunt atâtea lucruri!' },
  { c: 'B', poza: 'arata', t: 'Alegem ceva ce vezi în fiecare zi: guma ta de șters. Pare un lucru mic și simplu, dar vei vedea câte se pot spune despre ea.', s: { obiecte: [{ k: 'gm', e: '✏️', x: 312, y: 150, m: 120 }, { k: 'gl', w: 'guma de șters', box: true, bg: '#fecdd3', m: 28, x: 312, y: 300 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întrebările de sprijin ne arată ce să observăm. Ce este și unde se află? Cum este? Ce părți are? La ce folosește? Ce simt pentru el?', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Întrebarea Cum este? e cea mai bogată. O împărțim în patru: ce formă are, cât de mare este, ce culoare are și din ce material e făcut lucrul.', s: { obiecte: CUM } },
  { c: 'B', poza: 'arata', t: 'Observăm cu toate simțurile, nu doar cu ochii. Pipăim guma: e moale. O mirosim: are miros de căpșuni. Simțurile ne dau cuvinte noi pentru descriere.', s: { obiecte: SIMTURI } },
  { c: 'B', q: { text: 'La ce întrebare răspunde „din cauciuc”?', rostit: 'La ce întrebare răspund cuvintele: din cauciuc?', var: ['Cum este?', 'La ce folosește?', 'Unde se află?'], corect: 'Cum este?', bine: 'Bravo! Materialul face parte din răspunsul la întrebarea Cum este?', rau: 'Din cauciuc arată materialul. Materialul, forma, mărimea și culoarea răspund la: Cum este?' }, s: { obiecte: CUM } },
  { c: 'B', poza: 'arata', t: 'Pe ciornă scriem doar cuvinte-cheie: răspunsuri scurte la fiecare întrebare. Uite ciorna mea pentru guma de șters.', s: { obiecte: CIORNA } },
  { c: 'B', q: { text: 'Ce părți are guma din ciornă?', rostit: null, var: ['o parte roz și una albastră', 'un capac și un mâner', 'două roți'], corect: 'o parte roz și una albastră', bine: 'Corect! Partea roz șterge creionul, iar cea albastră, pixul.', rau: 'Ciorna spune: o parte roz, una albastră.' }, s: { obiecte: cu(CIORNA, ['q3', 'k3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Descrierea are trei părți. Introducerea spune ce descriem și unde se află. Cuprinsul spune cum este, ce părți are și la ce folosește. Încheierea spune ce simțim.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Din ciornă am scris descrierea. Ajutorul din penar. Guma mea de șters stă mereu în penar, lângă creioane. E dreptunghiulară, cât degetul meu mic, și moale ca plastilina.', s: { obiecte: text(['t1', 't2']) } },
  { c: 'B', poza: 'arata', t: 'O parte e roz, pentru creion, iar cealaltă e albastră, pentru pix. Când o duc la nas, miroase a căpșuni. Cu ea șterg greșelile, iar foaia rămâne curată. O păstrez cu grijă, pentru că mă ajută în fiecare zi.', s: { obiecte: text(['t3', 't4', 't5', 't6']) } },
  { c: 'B', q: { text: 'Ce propoziție răspunde la întrebarea: La ce folosește?', rostit: null, var: ['Cu ea șterg greșelile.', 'Miroase a căpșuni.', 'Stă în penar.'], corect: 'Cu ea șterg greșelile.', bine: 'Bravo! Ștersul greșelilor este folosul gumei.', rau: 'Folosul gumei este ștersul greșelilor: Cu ea șterg greșelile.' }, s: { obiecte: text('t5') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum învățăm să scriem frumos. Alegem însușiri precise. În loc de guma e frumoasă, scriem: e roz, moale, parfumată. Cuvântul frumos nu ne arată nimic.', s: { obiecte: [{ k: 'f1', w: 'guma e frumoasă', box: true, bg: '#fecaca', tai: true, m: 26, x: 312, y: 110 }, { k: 'f2', w: 'guma e roz, moale, parfumată', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 240 }] } },
  { c: 'B', poza: 'arata', t: 'Comparația leagă două lucruri care se aseamănă. Folosim cuvântul ca: moale ca plastilina. Sau cuvântul cât, pentru mărime: cât degetul meu mic.', s: { obiecte: text(['t2']) } },
  { c: 'B', q: { text: 'Care comparație se potrivește unei gume moi?', rostit: null, var: ['moale ca plastilina', 'tare ca piatra', 'rece ca gheața'], corect: 'moale ca plastilina', bine: 'Corect! Plastilina e moale, la fel ca guma. Comparația trebuie să se potrivească.', rau: 'Guma e moale, deci o comparăm cu ceva moale: ca plastilina.' } },
  { c: 'B', poza: 'arata', t: 'Hai să scriem împreună o propoziție din ciornă. Cuvintele-cheie sunt: o parte roz, una albastră. Cum le faci propoziție?', s: { obiecte: cu(CIORNA, ['q3', 'k3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Guma are o parte roz. Are și o parte albastră. Are două părți.' },
  { c: 'B', poza: 'arata', t: 'Ai toate ideile, dar ai scris are de trei ori. Le legăm într-o singură propoziție: O parte e roz, pentru creion, iar cealaltă e albastră, pentru pix. Cuvântul iar leagă cele două părți.', s: { obiecte: [{ k: 'r1', w: 'Are… Are… Are…', box: true, bg: '#fecaca', tai: true, m: 26, x: 312, y: 110 }, { k: 'r2', w: 'O parte e roz, iar cealaltă e albastră.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 240 }] } },
  { c: 'B', q: { text: 'Cum evităm repetarea cuvântului are?', rostit: null, var: ['legăm propozițiile', 'scriem are mai des', 'ștergem ideile'], corect: 'legăm propozițiile', bine: 'Bravo! Legăm ideile cu iar, și, care, și folosim și alte verbe: e, stă, miroase.', rau: 'Legăm propozițiile cu iar sau și, și folosim și alte verbe: e, stă, miroase.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: lista seacă. Roz. Moale. Căpșuni. Așa arată ciorna, nu descrierea! În descriere, cuvintele-cheie devin propoziții întregi.', s: { obiecte: [{ k: 'l1', w: 'Roz. Moale. Căpșuni.', box: true, bg: '#fecaca', tai: true, m: 28, x: 312, y: 120 }, { k: 'l2', w: 'Când o duc la nas, miroase a căpșuni.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: sărim de la una la alta. Dacă scriem culoarea, apoi ce simțim, apoi iar mărimea, cititorul se încurcă. Urmăm ordinea planului: întâi întregul, apoi părțile, apoi folosul.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: povestim în loc să descriem. Ieri am pierdut guma și am căutat-o sub bancă este o întâmplare. Descrierea arată cum este un lucru, nu ce s-a petrecut cu el.', s: { obiecte: [{ k: 'l1', w: 'Ieri am pierdut guma și am căutat-o sub bancă.', box: true, bg: '#fecaca', tai: true, m: 20, x: 312, y: 150 }] } },
  { c: 'B', q: { text: 'Care propoziție nu are loc într-o descriere?', rostit: null, var: ['Ieri am pierdut guma.', 'Guma e moale.', 'Miroase a căpșuni.'], corect: 'Ieri am pierdut guma.', bine: 'Corect! Este o întâmplare, nu o însușire a gumei.', rau: 'Moale și miroase a căpșuni arată cum este guma. Ieri am pierdut guma povestește o întâmplare.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum descrie tu un lucru din curtea școlii: castanul cel mare. Răspunde la întrebările de sprijin și scrie propoziții legate.', s: { obiecte: [{ k: 'cs', e: '🌳', x: 312, y: 170, m: 170 }] } },
  { c: 'C', poza: 'bucuros', t: 'Castanul din curtea școlii e cel mai înalt copac de acolo. Trunchiul lui e gros, aspru și cafeniu. Frunzele mari seamănă cu niște palme deschise.', s: { obiecte: castan(['a1', 'a2', 'a3']) } },
  { c: 'C', poza: 'bucuros', t: 'Toamna, din coji țepoase cad castane lucioase. Vara, la umbra lui ne jucăm în pauze. Îl iubesc, pentru că e ca un prieten bătrân al școlii.', s: { obiecte: castan(['a4', 'a5', 'a6']) } },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Ai spus ce este și unde se află, ai descris întregul, apoi părțile, ai spus la ce ne folosește și ai încheiat cu ce simți. Ai și două comparații.', s: { obiecte: CASTAN } },
  { c: 'B', q: { text: 'Ce comparație ai folosit pentru frunzele castanului?', rostit: null, var: ['ca niște palme deschise', 'gros și aspru', 'cel mai înalt'], corect: 'ca niște palme deschise', bine: 'Bravo! Frunzele de castan sunt făcute din cinci până la șapte frunzulițe, ca degetele unei palme.', rau: 'Comparația se recunoaște după cuvântul ca: frunzele seamănă cu niște palme deschise.' }, s: { obiecte: castan('a3') } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, revizuim, adică recitim cu atenție. Am un titlu potrivit? Am răspuns la toate întrebările? Am scris cu literă mare și am pus punct? Am repetat vreun cuvânt?', s: { obiecte: coloanaCuv([['v1', '✅ titlu potrivit'], ['v2', '✅ toate întrebările'], ['v3', '✅ literă mare, punct, diacritice'], ['v4', '✅ fără repetări']], 80, { m: 24, bg: '#bbf7d0' }, 80) } },
  { c: 'B', q: { text: 'Ce verificăm când revizuim descrierea?', rostit: null, var: ['repetările și punctuația', 'culoarea pixului', 'câte pagini are'], corect: 'repetările și punctuația', bine: 'Corect! Revizuim conținutul, ordinea, repetările și scrierea corectă.', rau: 'Când revizuim, căutăm repetările și greșelile de scriere: literă mare, punct, diacritice.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scriem o descriere.', s: { obiecte: [], card: { titlu: '⭐ Descrierea scrisă', randuri: ['Pornim de la întrebări: ce este, cum este, la ce folosește.', 'Pe ciornă scriem cuvinte-cheie, apoi propoziții legate.', 'Introducere, cuprins, încheiere: întâi întregul, apoi părțile.', 'Însușiri precise, simțuri și comparații cu ca.', 'Fără repetări, iar la sfârșit recitim și revizuim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pornim de la întrebări: ce este, cum este, ce părți are, la ce folosește, ce simțim.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce ne ajută să începem o descriere?', null, 'întrebările de sprijin', ['un desen', 'o glumă']),
    b('Care este o comparație?', null, 'dulce ca mierea', ['foarte dulce', 'o miere bună'], 'Comparația folosește cuvântul ca.'),
    b('Ce spune încheierea descrierii?', null, 'ce simțim', ['ce culoare are', 'unde se află']),
    // mediu
    e('Care cuvânt descrie mai precis un măr?', null, 'zemos', ['bun', 'frumos'], 'Un cuvânt precis ne arată cum este lucrul, nu doar că ne place.'),
    e('Ce simț folosești ca să afli că guma e moale?', null, 'pipăitul', ['auzul', 'mirosul']),
    e('Ce parte a descrierii spune unde se află lucrul?', null, 'introducerea', ['încheierea', 'titlul']),
    // de gândire
    e('Ieri mi-a căzut cana pe jos. Ce fel de propoziție este?', null, 'o întâmplare', ['o descriere', 'o comparație'], 'Descrierea arată cum este un lucru, nu ce s-a petrecut cu el.'),
    e('Banca are patru picioare. Are un sertar. Are culoarea verde. Ce trebuie îmbunătățit?', null, 'repetarea lui are', ['lungimea', 'culoarea'], 'Legăm propozițiile și folosim și alte cuvinte în loc de are.'),
  ];
}
