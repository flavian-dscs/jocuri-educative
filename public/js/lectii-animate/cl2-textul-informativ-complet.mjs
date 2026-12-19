// Comunicare în limba română, clasa a II-a (varianta Completă): textul informativ – informații adevărate, care se pot
// verifica; unde găsim astfel de texte (enciclopedii, reviste pentru copii, etichete); titlul anunță tema; fiecare
// alineat are ideea lui (unde trăiește, cum arată, ce mănâncă, ce face iarna); cuvântul nou explicat în text
// (a hiberna); imaginea cu explicații; capcane: animalul care vorbește (poveste), părerea față de informație,
// răspunsul care nu se află în text; aplicăm: o fișă despre veveriță, cu verificarea informațiilor.
// Text original: „Ariciul” (fapte reale: trăiește în păduri, livezi, grădini; are țepi și se strânge ghem când
// se sperie; ziua doarme, noaptea caută hrană; mănâncă insecte, râme, melci; iarna hibernează într-un culcuș de
// frunze). Veverița nu hibernează: toamna își ascunde hrană. Profesor: Bipo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-textul-informativ-complet', baza: 'cl2-textul-informativ', titlu: 'Textul informativ: aflăm lucruri adevărate', icon: '🐝', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-romana-textul-informativ'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
// textul: patru alineate, fiecare pe două rânduri (tabla nu desparte singură rândurile lungi)
const ALINEATE = [
  ['Ariciul este un animal mic și sălbatic.', 'Trăiește în păduri, în livezi și în grădini.'],
  ['Corpul lui este acoperit cu țepi.', 'Când se sperie, ariciul se strânge ghem.'],
  ['Ziua doarme, iar noaptea caută hrană.', 'Mănâncă insecte, râme și melci.'],
  ['Iarna, ariciul hibernează.', 'Doarme toată iarna, într-un culcuș de frunze.'],
];
const TEXT = [
  { k: 'titlu', w: 'Ariciul', x: 312, y: 30, m: 30, c: GALBEN },
  ...ALINEATE.flatMap(([r1, r2], i) => [
    { k: `a${i}`, w: r1, box: true, m: 16, x: 312, y: 80 + i * 86 },
    { k: `a${i}b`, w: r2, box: true, m: 16, x: 312, y: 112 + i * 86 },
  ]),
];
const AL = (...i) => i.flatMap((n) => [`a${n}`, `a${n}b`]);
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: GALBEN });
// organizatorul: întrebarea în stânga, răspunsul în dreapta
const fisa = (titlu, randuri) => [
  { k: 'ft', w: titlu, m: 28, c: GALBEN, x: 312, y: 40 },
  ...randuri.flatMap(([q, r, bg = ALBASTRU], i) => [
    { k: `fq${i}`, w: q, box: true, bg, m: 20, x: 150, y: 110 + i * 76 },
    { k: `fr${i}`, w: r, box: true, m: 18, x: 430, y: 110 + i * 76 },
  ]),
];
const IDEI = fisa('Ariciul', [['📍 Unde trăiește?', 'primul alineat'], ['🦔 Cum arată?', 'al doilea alineat'], ['🐛 Ce mănâncă?', 'al treilea alineat'], ['❄️ Ce face iarna?', 'al patrulea alineat']]);
const VEVERITA_GOL = fisa('Veverița', [['📍 Unde trăiește?', '…'], ['🐿️ Cum arată?', '…'], ['🌰 Ce mănâncă?', '…'], ['❄️ Ce face iarna?', '…']]);
const VEVERITA = fisa('Veverița', [['📍 Unde trăiește?', 'în copaci, în pădure', VERDE], ['🐿️ Cum arată?', 'coadă stufoasă', VERDE], ['🌰 Ce mănâncă?', 'alune, nuci, ghinde', VERDE], ['❄️ Ce face iarna?', 'mănâncă din ascunzători', VERDE]]);
const doua = (a, b, la, lb, bga = ROSU, bgb = VERDE) => [
  { k: 'da', w: a, box: true, bg: bga, m: 19, x: 312, y: 110, l: la },
  { k: 'db', w: b, box: true, bg: bgb, m: 19, x: 312, y: 260, l: lb },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Îți amintești textul despre albine? Azi citim un text informativ ca adevărați cercetători: găsim informații, cuvinte noi și imagini cu explicații.' },
  { c: 'C', poza: 'gandeste', t: 'Textul informativ ne spune lucruri adevărate, nu-i așa?' },
  { c: 'B', poza: 'arata', t: 'Exact. Ne dă informații, adică lucruri adevărate, care se pot verifica. Le găsim în enciclopedii pentru copii, în reviste, ba chiar și pe eticheta unui borcan cu miere.', s: { obiecte: rand([['enc', '📚', 'enciclopedie'], ['rev', '📰', 'revistă'], ['et', '🏷️', 'etichetă']], 170, { m: 100 }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Citim textul Ariciul. Titlul ne spune despre ce vom afla: despre arici. Fiecare alineat începe pe un rând nou, puțin mai înăuntru, și ne spune altceva.', s: { obiecte: cu(TEXT, 'titlu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ariciul este un animal mic și sălbatic. Trăiește în păduri, în livezi și în grădini. Corpul lui este acoperit cu țepi. Când se sperie, ariciul se strânge ghem.', s: { obiecte: lumina(AL(0, 1)) } },
  { c: 'B', poza: 'arata', t: 'Ziua doarme, iar noaptea caută hrană. Mănâncă insecte, râme și melci. Iarna, ariciul hibernează. Doarme toată iarna, într-un culcuș de frunze.', s: { obiecte: lumina(AL(2, 3)) } },
  { c: 'B', q: { text: 'Câte alineate are textul „Ariciul”?', rostit: 'Câte alineate are textul Ariciul?', var: ['patru', 'opt', 'două'], corect: 'patru', bine: 'Bravo! Sunt patru alineate. Fiecare are două rânduri și o idee a lui.', rau: 'Sunt opt rânduri, dar numai patru alineate. Un alineat poate avea mai multe rânduri și are o singură idee.' }, s: { obiecte: TEXT } },
  { c: 'B', poza: 'arata', t: 'Fiecare alineat răspunde la o întrebare. Primul: unde trăiește? Al doilea: cum arată? Al treilea: ce face și ce mănâncă? Al patrulea: ce face iarna?', s: { obiecte: IDEI } },
  { c: 'B', q: { text: 'În care alineat afli ce mănâncă ariciul?', rostit: null, var: ['în al treilea', 'în primul', 'în al patrulea'], corect: 'în al treilea', bine: 'Corect! Al treilea alineat spune: mănâncă insecte, râme și melci.', rau: 'Hrana apare în al treilea alineat: mănâncă insecte, râme și melci.' }, s: { obiecte: TEXT } },
  { c: 'B', poza: 'arata', t: 'În text apare un cuvânt nou: hibernează. Autorul ni-l explică imediat: doarme toată iarna. Când nu înțelegi un cuvânt, caută explicația în text, în dicționar sau întreabă un adult.', s: { obiecte: [...lumina('a3b').filter((o) => o.k.startsWith('a3')), { k: 'dic', w: 'a hiberna = a dormi toată iarna', box: true, bg: VERDE, m: 24, x: 312, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Textele informative au des imagini cu explicații. Cuvintele scurte de lângă desen ne spun numele fiecărei părți: țepii tari, botul ascuțit, lăbuțele scurte.', s: { obiecte: [{ k: 'ar', e: '🦔', x: 312, y: 190, m: 160 }, { k: 'x1', w: 'țepi tari ➜', box: true, bg: ALBASTRU, m: 20, x: 120, y: 120 }, { k: 'x2', w: '⬅ bot ascuțit', box: true, bg: ALBASTRU, m: 20, x: 510, y: 210 }, { k: 'x3', w: 'lăbuțe scurte ➜', box: true, bg: ALBASTRU, m: 20, x: 130, y: 300 }] } },
  { c: 'B', q: { text: 'Ce face ariciul când se sperie?', rostit: null, var: ['se strânge ghem', 'se urcă în copac', 'fuge în apă'], corect: 'se strânge ghem', bine: 'Bravo! Se strânge ghem, iar țepii îl apără ca o armură.', rau: 'Al doilea alineat spune: când se sperie, ariciul se strânge ghem. Așa îl apără țepii.' }, s: { obiecte: lumina(AL(1)) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum pui tu întrebări textului, ca un cercetător. Eu întreb, tu cauți răspunsul. Când caută ariciul hrană?', s: { obiecte: TEXT } },
  { c: 'C', poza: 'gandeste', t: 'Ziua, pentru că atunci e lumină și vede bine!' },
  { c: 'B', poza: 'arata', t: 'Ai ghicit, dar nu ai căutat în text! Al treilea alineat spune: ziua doarme, iar noaptea caută hrană. La un text informativ nu ghicim: căutăm răspunsul scris.', s: { obiecte: lumina(AL(2)) } },
  { c: 'B', q: { text: 'Din ce își face ariciul culcușul de iarnă?', rostit: null, var: ['din frunze', 'din pietre', 'din zăpadă'], corect: 'din frunze', bine: 'Corect! L-ai găsit în ultimul alineat: un culcuș de frunze.', rau: 'Caută în ultimul alineat: doarme toată iarna, într-un culcuș de frunze.' }, s: { obiecte: lumina(AL(3)) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: animalul care vorbește. Ariciul Țepușel și-a pus fularul și a plecat la bal. Asta este o poveste. Animalele adevărate nu poartă fular și nu merg la bal.', s: { obiecte: doua('Ariciul Țepușel și-a pus fularul și a plecat la bal.', 'Ariciul doarme ziua și caută hrană noaptea.', 'poveste', 'text informativ') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: părerea. Ariciul este cel mai drăguț animal. Aceasta este o părere: unii cred așa, alții nu. Ariciul are țepi este o informație: oricine poate verifica.', s: { obiecte: doua('Ariciul este cel mai drăguț animal.', 'Ariciul are țepi.', 'părere', 'informație', GALBEN) } },
  { c: 'B', q: { text: 'Care propoziție este o informație, nu o părere?', rostit: null, var: ['Ariciul mănâncă melci.', 'Ariciul e foarte simpatic.', 'Ariciul e cel mai frumos.'], corect: 'Ariciul mănâncă melci.', bine: 'Bravo! Că mănâncă melci putem verifica. Simpatic și frumos sunt păreri.', rau: 'Simpatic și frumos sunt păreri: fiecare simte altfel. Ariciul mănâncă melci este o informație care se poate verifica.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: răspunsul care nu este în text. Dacă textul nu spune ceva, nu inventăm. Răspundem cinstit: textul nu spune.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Câți pui are o mamă arici? Caută în text.', rostit: null, var: ['textul nu spune', 'doi pui', 'zece pui'], corect: 'textul nu spune', bine: 'Corect! Textul nu vorbește despre pui. Ca să aflăm, căutăm în altă carte.', rau: 'Citește din nou: niciun alineat nu vorbește despre pui. Răspunsul corect este: textul nu spune.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum scriem împreună o fișă despre alt animal: veverița. Folosim aceleași întrebări: unde trăiește, cum arată, ce mănâncă și ce face iarna.', s: { obiecte: VEVERITA_GOL } },
  { c: 'C', poza: 'bucuros', t: 'Veverița trăiește în copaci, are coada stufoasă și mănâncă alune, nuci și ghinde. Iarna doarme, ca ariciul!' },
  { c: 'B', poza: 'arata', t: 'Primele trei informații sunt adevărate. Dar veverița nu doarme toată iarna! Toamna își ascunde alune și ghinde, iar iarna le caută și le mănâncă. Bine că am verificat într-o enciclopedie!', s: { obiecte: cu(VEVERITA, 'fr3', { lumina: true, bg: GALBEN }) } },
  { c: 'B', q: { text: 'Ce face veverița toamna, ca să aibă hrană iarna?', rostit: null, var: ['își ascunde hrană', 'zboară spre sud', 'doarme în frunze'], corect: 'își ascunde hrană', bine: 'Bravo! Își ascunde alune și ghinde, apoi le caută iarna.', rau: 'Veverița nu doarme toată iarna. Toamna își ascunde alune și ghinde, ca să aibă ce mânca iarna.' } },
  { c: 'B', poza: 'bucuros', t: 'Fișa ta are titlu, informații adevărate, așezate pe idei. Mai poți adăuga un desen cu explicații. Așa arată un text informativ scris chiar de tine!', s: { obiecte: VEVERITA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce este un text informativ și cum îl citim.', s: { obiecte: [], card: { titlu: '⭐ Textul informativ', randuri: ['Ne dă informații adevărate, care se pot verifica.', 'Titlul spune despre ce aflăm.', 'Fiecare alineat are ideea lui.', 'Căutăm răspunsul în text, nu îl ghicim.', 'Informația se poate verifica, părerea nu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Textul informativ spune lucruri adevărate. Caută răspunsul scris în text.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce ne dă un text informativ?', null, 'informații adevărate', ['o poveste inventată', 'versuri cu rimă']),
    b('Unde găsim des texte informative?', null, 'în enciclopedii', ['în basme', 'în ghicitori']),
    b('Ce face ariciul iarna?', null, 'hibernează', ['zboară departe', 'înoată în lac'], 'Amintește-ți ultimul alineat din textul Ariciul.'),
    // mediu
    e('Ce înseamnă „a hiberna”?', 'Ce înseamnă a hiberna?', 'a dormi toată iarna', ['a alerga repede', 'a mânca mult'], 'Explicația era chiar în text, după cuvântul nou.'),
    e('Ce mănâncă ariciul?', null, 'insecte, râme, melci', ['iarbă și flori', 'pește'], 'Amintește-ți al treilea alineat din textul Ariciul.'),
    e('Care propoziție este o părere?', null, 'Iarna e cel mai frumos anotimp.', ['Iarna zilele sunt scurte.', 'Apa îngheață la frig.'], 'Părerea arată ce crede cineva. Informația se poate verifica.'),
    // de gândire
    e('Textul spune: „Bufnița vânează noaptea.” Ce culoare are bufnița?', 'Textul spune: Bufnița vânează noaptea. Ce culoare are bufnița?', 'textul nu spune', ['albă', 'maro'], 'Dacă textul nu spune ceva, nu inventăm răspunsul.'),
    e('Care titlu se potrivește unui text informativ?', null, 'Ursul brun', ['Ursul care vorbea', 'Ursulețul fermecat'], 'Textul informativ nu are animale care vorbesc sau fermecate.'),
  ];
}
