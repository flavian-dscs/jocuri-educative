// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre deducții și concluzii
// simple – ce știm deja (indiciul, predicția, personajul); ce este o deducție (a deduce: aflăm ce textul nu spune
// direct, din indiciile din text și din ce știm din viață); deducția nu e predicție; ce putem deduce (ce simte un
// personaj, cum este, cine a făcut, ce s-a întâmplat înainte, unde și când); spus direct, dedus sau inventat și
// proba „De unde știu?”; ce este o concluzie (ideea care reiese din tot textul; „deci”, „așadar”, „prin urmare”,
// „în concluzie”), la textul literar și la textul informativ; capcane (un singur indiciu, concluzia prea mare,
// părerea în locul concluziei); aplicăm pe un text nou.
// Programa: CS 3.1 „formularea de concluzii simple pe baza lecturii”; CS 1.1 „realizarea de deducții simple”.
// Texte originale: „Ziua cea mare”, „Ariciul” și „Grădina doamnei Elena”, de Bipo.
// Variantele De bază și Completă: cl4-deductii-concluzii(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-deductii-concluzii-integral', baza: 'cl4-deductii-concluzii', titlu: 'Deducții și concluzii simple din text', icon: '🕵️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-deductii-concluzii'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este o deducție', 'Ce putem deduce', 'Spus, dedus sau inventat', 'Ce este o concluzie', 'Concluzia la textul informativ', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const C_G = '#fde68a', C_V = '#bbf7d0', C_A = '#bfdbfe', C_R = '#fecdd3', C_C = '#e0f2fe';
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: C_G });
const em = (e, x = 312, y = 110, m = 90, k = 'em') => ({ k, e, x, y, m });
const box = (k, w, y, bg = C_G, m = 22, x = 312, l) => ({ k, w, box: true, bg, m, x, y, ...(l ? { l } : {}) });
const titlu = (w, k = 'tt') => ({ k, w, x: 312, y: 36, m: 26, c: C_G });
const text = (w, linii, y = 100, dy = 58) => [titlu(w), ...coloanaCuv(linii, y, { m: 17 }, dy)];
const scena = (e, linii) => [em(e, 312, 80, 70), ...coloanaCuv(linii, 190, { m: 18 }, 60)];

const STIM = [
  box('s1', 'indiciul: o informație din text', 90, C_A, 22),
  box('s2', 'predicția: ce cred că va urma', 170, C_G, 22),
  box('s3', 'personajele: cei care participă la întâmplări', 250, C_V, 20),
];
const DEF = [em('🕵️', 312, 90, 80, 'det'), box('d1', 'A deduce = a afla ce textul', 210, C_V, 24), box('d2', 'nu spune direct, din indicii.', 270, C_V, 24)];
const Z = 'Ziua cea mare';
const I1 = text(Z, [
  ['i0', 'Ionuț s-a trezit înainte să sune ceasul.'],
  ['i1', 'Și-a pus cămașa albă și și-a lustruit pantofii.'],
  ['i2', 'La micul dejun, abia a gustat din cană.'],
  ['i3', 'Tot repeta în gând primul vers al unui cântec.'],
  ['i4', 'Mama l-a mângâiat: – Vei cânta minunat!'],
], 90, 56);
const FORMULA = [
  box('g1', 'Textul spune: abia a gustat din cană.', 60, C_A, 19),
  em('➕', 312, 115, 34, 'j1'),
  box('g2', 'Eu știu: când avem emoții, nu ne e foame.', 170, C_C, 19),
  em('⬇️', 312, 230, 40, 'j2'),
  box('g3', 'Deduc: Ionuț este emoționat.', 300, C_V, 24),
];
const DIFERENTA = [
  box('dp', 'predicția', 120, C_G, 26, 160, 'ce va urma'), box('dd', 'deducția', 120, C_V, 26, 464, 'ce e ascuns acum'),
  em('🔮', 160, 260, 80, 'dpe'), em('🕵️', 464, 260, 80, 'dde'),
];
const TIPURI = coloanaCuv([
  ['t1', '😊 ce simte un personaj'],
  ['t2', '🧩 cum este un personaj'],
  ['t3', '👣 cine a făcut ceva'],
  ['t4', '❓ de ce s-a întâmplat ceva'],
  ['t5', '⏪ ce s-a întâmplat înainte'],
  ['t6', '📍 unde și când se petrece'],
], 45, { m: 19, bg: C_C }, 54);
const URME = scena('🐾', [['u0', 'Pe covorul alb erau urme mici de noroi,'], ['u1', 'care duceau spre canapea.'], ['u2', 'Pe canapea dormea cățelul Pufi, cu lăbuțele ude.']]);
const UMBRELA = scena('☂️', [['m0', 'Maria a intrat în clasă cu umbrela udă'], ['m1', 'și cu ghetele pline de apă.'], ['m2', 'Deduc: afară a plouat.']]);
const MARE = scena('🌊', [['v0', 'Valurile foșneau, iar pescărușii țipau'], ['v1', 'deasupra nisipului fierbinte.']]);
const TREI = [
  box('h1', 'spus direct', 70, C_A, 22, 110), box('h2', 'dedus', 70, C_V, 22, 312), box('h3', 'inventat', 70, C_R, 22, 514),
  box('x1', 'cămașa albă', 150, '#fffbea', 18, 110), box('x2', 'e emoționat', 150, '#fffbea', 18, 312), box('x3', 'are un câine', 150, '#fffbea', 18, 514),
  box('n1', 'scris în text', 230, C_C, 16, 110), box('n2', 'din indicii', 230, C_C, 16, 312), box('n3', 'nu apare deloc', 230, C_C, 16, 514),
  box('pr', 'De unde știu? → arăt indiciul în text', 320, C_G, 20),
];
const CONC = [
  em('🧩', 312, 80, 70, 'cz'),
  box('c1', 'Concluzia: ideea care reiese din tot textul', 180, C_V, 21),
  box('c2', 'deci • așadar • prin urmare • în concluzie', 270, C_G, 20),
];
const I2 = text(Z, [
  ['i5', 'Seara, Ionuț a intrat pe ușă zâmbind,'],
  ['i6', 'cu o diplomă în mână.'],
  ['i7', 'I-a îmbrățișat pe toți și a spus:'],
  ['i8', '– Data viitoare n-o să mai am emoții!'],
], 100, 60);
const IDEEA = [em('🏅', 312, 90, 80, 'dip'), box('k1', 'Deci, pregătirea făcută cu grijă', 210, C_V, 24), box('k2', 'ne ajută să trecem peste emoții.', 270, C_V, 24)];
const ARICI = [...text('Ariciul', [
  ['a0', 'Toamna, ariciul mănâncă mult'],
  ['a1', 'și adună grăsime sub piele.'],
  ['a2', 'Își face un culcuș din frunze uscate, sub o tufă.'],
  ['a3', 'Doarme acolo toată iarna.'],
  ['a4', 'Primăvara se trezește slăbit și flămând.'],
], 85, 54), em('🦔', 312, 345, 46, 'ar')];
const capcana = (e, w, bg = C_R) => [em(e, 312, 110, 90, 'cpe'), box('cpw', w, 260, bg, 20)];
const G = 'Grădina doamnei Elena';
const E1 = [...text(G, [
  ['e0', 'În fiecare dimineață, doamna Elena'],
  ['e1', 'ieșea în grădină cu stropitoarea.'],
  ['e2', 'Vorbea cu trandafirii ca și cu niște prieteni.'],
  ['e3', 'Vecinii se opreau la gard să privească florile.'],
], 100, 60), em('🌹', 312, 340, 50, 'tr')];
const E2 = [...text(G, [
  ['e4', 'Când doamna Elena a plecat o săptămână,'],
  ['e5', 'Luca, băiatul vecinilor,'],
  ['e6', 'a udat grădina în fiecare seară.'],
  ['e7', 'La întoarcere, ea i-a dăruit lui Luca'],
  ['e8', 'primul trandafir înflorit.'],
], 90, 56), em('🌹', 312, 345, 46, 'tr')];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre deducții și concluzii: cum aflăm ce textul nu spune direct și cum tragem o concluzie.', s: { obiecte: [em('🕵️', 312, 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Să tragi o concluzie? Tragi de ea ca de o sfoară?' },
  { c: 'B', poza: 'bucuros', t: 'E doar o expresie! A trage o concluzie înseamnă a ajunge la o idee, după ce ai pus cap la cap tot ce ai aflat. Detectivii fac asta tot timpul.', s: { obiecte: [em('🔍', 230, 160, 90, 'e1'), em('🧩', 400, 160, 90, 'e2')] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Indiciul este o informație din text care ne ajută să ne dăm seama de ceva. Predicția este o presupunere despre ce va urma.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Mai știi că personajele sunt cei care participă la întâmplări. Autorul nu ne spune mereu totul despre ele. Unele lucruri le lasă pe seama cititorului.', s: { obiecte: lumina(STIM, 's3') } },
  { c: 'B', q: { text: 'Ce este un indiciu?', var: ['o informație din text care ne ajută', 'o părere a mea', 'titlul textului'], corect: 'o informație din text care ne ajută', bine: 'Corect! Indiciile sunt urmele pe care le caută cititorul-detectiv.', rau: 'Indiciul nu e o părere. Este o informație din text care ne ajută să ne dăm seama de ceva.' }, s: { obiecte: lumina(STIM, 's1') } },
  { c: 'B', q: { text: 'Care propoziție este o predicție?', var: ['Cred că Dan va câștiga cursa.', 'Dan a câștigat cursa ieri.', 'Dan este colegul meu.'], corect: 'Cred că Dan va câștiga cursa.', bine: 'Bravo! Predicția privește ce va urma.', rau: 'Predicția spune ce va urma. Celelalte spun ce s-a întâmplat sau ce este deja.' }, s: { obiecte: lumina(STIM, 's2') } },
  { c: 'C', poza: 'gandeste', t: 'Și ce facem cu lucrurile pe care autorul nu le spune?' },

  // Ce este o deducție
  { cap: 2, c: 'B', poza: 'arata', t: 'Le descoperim! A deduce înseamnă a afla ceva ce textul nu spune direct, pornind de la indicii. Ce aflăm astfel se numește deducție.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Ascultă textul Ziua cea mare. Ionuț s-a trezit înainte să sune ceasul. Și-a pus cămașa albă și și-a lustruit pantofii. La micul dejun, abia a gustat din cană.', s: { obiecte: lumina(I1, ['i0', 'i1', 'i2']) } },
  { c: 'B', poza: 'arata', t: 'Tot repeta în gând primul vers al unui cântec. Mama l-a mângâiat pe creștet și i-a spus: Vei cânta minunat!', s: { obiecte: lumina(I1, ['i3', 'i4']) } },
  { c: 'B', q: { text: 'Cum se simte Ionuț?', var: ['emoționat', 'plictisit', 'somnoros'], corect: 'emoționat', bine: 'Bravo! Textul nu spune cuvântul emoționat, dar indiciile îl arată: s-a trezit devreme, abia a mâncat și repetă în gând.', rau: 'Uită-te la indicii: s-a trezit înainte de ceas, abia a mâncat, repetă în gând. Ionuț este emoționat.' }, s: { obiecte: lumina(I1, ['i0', 'i2', 'i3']) } },
  { c: 'B', poza: 'arata', t: 'Cum ai lucrat? Ai luat ce spune textul și ai adăugat ce știi tu din viață: când avem emoții, nu ne e foame. Indiciile plus ce știm duc la deducție.', s: { obiecte: FORMULA } },
  { c: 'B', q: { text: 'Unde merge Ionuț în ziua cea mare?', var: ['să cânte în fața unor oameni', 'la cumpărături', 'la o plimbare cu bicicleta'], corect: 'să cânte în fața unor oameni', bine: 'Excelent! Cămașa albă, cântecul repetat și vorbele mamei duc la aceeași deducție.', rau: 'Leagă indiciile: cămașa albă, cântecul repetat în gând și vorbele mamei: Vei cânta minunat!' }, s: { obiecte: lumina(I1, ['i1', 'i3', 'i4']) } },
  { c: 'B', poza: 'arata', t: 'Atenție, deducția nu e predicție! Predicția spune ce va urma. Deducția descoperă ce e ascuns chiar acum, în ce am citit deja.', s: { obiecte: DIFERENTA } },

  // Ce putem deduce
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem deduce multe lucruri: ce simte un personaj, cum este el, cine a făcut ceva, de ce s-a întâmplat, ce s-a întâmplat înainte, unde și când se petrece.', s: { obiecte: TIPURI } },
  { c: 'B', q: { text: 'Ionuț și-a lustruit pantofii și a repetat cântecul. Cum este el?', var: ['se pregătește cu grijă', 'este leneș', 'este neatent'], corect: 'se pregătește cu grijă', bine: 'Bravo! Felul de a fi al unui personaj îl deducem din faptele lui.', rau: 'Cine își lustruiește pantofii și repetă cântecul nu e leneș. Ionuț se pregătește cu grijă.' }, s: { obiecte: cu(TIPURI, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum: cine a făcut? Pe covorul alb erau urme mici de noroi, care duceau spre canapea. Pe canapea dormea cățelul Pufi, cu lăbuțele ude.', s: { obiecte: URME } },
  { c: 'B', q: { text: 'Cine a lăsat urmele pe covor?', var: ['cățelul Pufi', 'mama', 'un musafir'], corect: 'cățelul Pufi', bine: 'Corect! Urmele sunt mici, duc spre canapea, iar Pufi are lăbuțele ude.', rau: 'Indiciile: urmele mici duc spre canapea, unde doarme Pufi cu lăbuțele ude.' }, s: { obiecte: cu(URME, 'u2', { lumina: true, bg: C_G }) } },
  { c: 'B', poza: 'arata', t: 'Ce s-a întâmplat înainte? Maria a intrat în clasă cu umbrela udă și cu ghetele pline de apă. Textul nu spune că a plouat, dar noi deducem asta.', s: { obiecte: UMBRELA } },
  { c: 'B', poza: 'arata', t: 'Unde și când? Ascultă: Valurile foșneau, iar pescărușii țipau deasupra nisipului fierbinte.', s: { obiecte: MARE } },
  { c: 'B', q: { text: 'Unde și când se petrece întâmplarea?', var: ['la mare, vara', 'la munte, iarna', 'în clasă, toamna'], corect: 'la mare, vara', bine: 'Bravo! Valurile și pescărușii arată marea. Nisipul fierbinte arată vara.', rau: 'Valurile și pescărușii sunt la mare. Nisipul fierbinte ne spune că e vară.' }, s: { obiecte: MARE } },

  // Spus, dedus sau inventat
  { cap: 4, c: 'B', poza: 'arata', t: 'Despre un text putem spune trei feluri de lucruri. Unele sunt spuse direct, scrise chiar în text. Altele sunt deduse, din indicii. Iar altele sunt inventate: nu apar în text și nici nu se pot deduce.', s: { obiecte: TREI.filter((o) => o.k !== 'pr') } },
  { c: 'B', q: { text: '„Ionuț s-a trezit înainte să sune ceasul.” Ce fel de informație este?', rostit: 'Ionuț s-a trezit înainte să sune ceasul. Ce fel de informație este?', var: ['spusă direct', 'dedusă', 'inventată'], corect: 'spusă direct', bine: 'Corect! Scrie chiar așa în text.', rau: 'Propoziția este scrisă chiar în text, deci este spusă direct.' }, s: { obiecte: lumina(I1, 'i0') } },
  { c: 'B', q: { text: '„Ionuț are un frate mai mare.” Ce fel de informație este?', rostit: 'Ionuț are un frate mai mare. Ce fel de informație este?', var: ['inventată', 'spusă direct', 'dedusă'], corect: 'inventată', bine: 'Bravo! Nimic din text nu vorbește despre un frate. E o invenție.', rau: 'Textul nu pomenește niciun frate și nu avem niciun indiciu. Deci informația este inventată.' }, s: { obiecte: I1 } },
  { c: 'B', poza: 'arata', t: 'Ca să verificăm o deducție, facem proba: De unde știu? Trebuie să putem arăta în text indiciile. Dacă nu le găsim, nu e deducție, ci invenție.', s: { obiecte: TREI } },
  { c: 'C', poza: 'bucuros', t: 'Ionuț e emoționat. De unde știu? Abia a gustat din cană și repetă cântecul în gând!' },

  // Ce este o concluzie
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, concluzia. Concluzia este ideea care reiese din tot textul, după ce punem cap la cap toate informațiile. O începem adesea cu deci, așadar, prin urmare sau în concluzie.', s: { obiecte: CONC } },
  { c: 'B', poza: 'arata', t: 'Ascultă finalul textului. Seara, Ionuț a intrat pe ușă zâmbind, cu o diplomă în mână. I-a îmbrățișat pe toți și a spus: Data viitoare n-o să mai am emoții!', s: { obiecte: lumina(I2, ['i5', 'i6', 'i7', 'i8']) } },
  { c: 'B', q: { text: 'Ce deduci din finalul textului?', var: ['Ionuț a cântat foarte bine', 'Ionuț a pierdut diploma', 'Ionuț nu a mai cântat'], corect: 'Ionuț a cântat foarte bine', bine: 'Bravo! Zâmbetul și diploma arată că i-a mers foarte bine.', rau: 'Ionuț vine zâmbind, cu o diplomă în mână. Deci a cântat foarte bine.' }, s: { obiecte: lumina(I2, ['i5', 'i6']) } },
  { c: 'B', poza: 'arata', t: 'Punem totul cap la cap. Ionuț a avut emoții, s-a pregătit cu grijă și a primit o diplomă. Deci, pregătirea făcută cu grijă ne ajută să trecem peste emoții.', s: { obiecte: IDEEA } },
  { c: 'B', q: { text: 'Care este concluzia potrivită pentru textul „Ziua cea mare”?', rostit: 'Care este concluzia potrivită pentru textul Ziua cea mare?', var: ['Pregătirea ne ajută să trecem peste emoții.', 'Cămașa albă aduce diplome.', 'Dimineața nu trebuie să mâncăm.'], corect: 'Pregătirea ne ajută să trecem peste emoții.', bine: 'Corect! Concluzia adună tot textul într-o idee.', rau: 'Concluzia nu ia un detaliu la întâmplare. Ea adună tot textul: Ionuț s-a pregătit și a trecut peste emoții.' }, s: { obiecte: IDEEA } },
  { c: 'B', poza: 'arata', t: 'Vezi diferența? Deducția privește un detaliu, de pildă cum se simte Ionuț. Concluzia privește tot textul și ce învățăm din el.' },

  // Concluzia la textul informativ
  { cap: 6, c: 'B', poza: 'arata', t: 'Tragem concluzii și din textele informative. Ascultă textul Ariciul. Toamna, ariciul mănâncă mult și adună grăsime sub piele. Își face un culcuș din frunze uscate, sub o tufă.', s: { obiecte: lumina(ARICI, ['a0', 'a1', 'a2']) } },
  { c: 'B', poza: 'arata', t: 'Doarme acolo toată iarna. Primăvara se trezește slăbit și flămând.', s: { obiecte: lumina(ARICI, ['a3', 'a4']) } },
  { c: 'B', q: { text: 'De ce mănâncă ariciul atât de mult toamna?', var: ['ca să aibă rezerve pentru iarnă', 'pentru că toamna e lacom', 'ca să-i crească țepi noi'], corect: 'ca să aibă rezerve pentru iarnă', bine: 'Bravo, ai făcut o deducție! Primăvara se trezește slăbit, deci iarna a folosit grăsimea adunată.', rau: 'Leagă indiciile: toamna adună grăsime, doarme toată iarna, iar primăvara e slăbit. Grăsimea îi ajunge peste iarnă.' }, s: { obiecte: lumina(ARICI, ['a1', 'a4']) } },
  { c: 'B', q: { text: 'Care este concluzia textului „Ariciul”?', rostit: 'Care este concluzia textului Ariciul?', var: ['Ariciul se pregătește din toamnă pentru iarnă.', 'Toate animalele dorm iarna.', 'Ariciul e cel mai drăguț animal.'], corect: 'Ariciul se pregătește din toamnă pentru iarnă.', bine: 'Corect! Concluzia adună informațiile din text, fără să adauge ce nu scrie acolo.', rau: 'Textul vorbește doar despre arici, nu despre toate animalele. Iar drăguț este o părere. Concluzia: ariciul se pregătește din toamnă pentru iarnă.' }, s: { obiecte: ARICI } },
  { c: 'B', poza: 'arata', t: 'La textul informativ, concluzia adună informațiile într-o idee mare. Nu adaugă nimic ce nu scrie în text.' },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: un singur indiciu ne poate păcăli. Sorin are genunchiul julit. A căzut de pe bicicletă? Poate. Dar poate a căzut la fotbal sau pe scări. Ne trebuie mai multe indicii.', s: { obiecte: capcana('🩹', 'Sorin are genunchiul julit.') } },
  { c: 'B', q: { text: 'Sorin are genunchiul julit, casca pe cap și ține de ghidon o bicicletă. Ce deduci?', var: ['a căzut de pe bicicletă', 'a căzut pe scări', 's-a lovit la fotbal'], corect: 'a căzut de pe bicicletă', bine: 'Bravo! Trei indicii spun același lucru: genunchiul julit, casca și bicicleta.', rau: 'Uită-te la toate indiciile: casca și bicicleta se potrivesc cu genunchiul julit.' }, s: { obiecte: capcana('🚲', 'genunchi julit + cască + bicicletă', C_V) } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: concluzia prea mare. Cuvintele toți, toate, mereu și niciodată sunt semne de alarmă. Textul despre arici nu spune nimic despre toate animalele.', s: { obiecte: capcana('🚨', 'toți • toate • mereu • niciodată', C_G) } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: părerea în locul concluziei. Ariciul e cel mai drăguț animal este părerea mea. Concluzia vine din faptele din text, nu din ce îmi place mie.', s: { obiecte: capcana('💭', 'Ariciul e cel mai drăguț animal.') } },
  { c: 'B', q: { text: 'Care este o concluzie din text, nu o părere?', var: ['Ariciul are nevoie de grăsime ca să treacă iarna.', 'Aricii sunt cei mai simpatici.', 'Aș vrea un arici acasă.'], corect: 'Ariciul are nevoie de grăsime ca să treacă iarna.', bine: 'Corect! Ea se sprijină pe faptele din text.', rau: 'Simpatici și aș vrea arată ce simt eu. Concluzia vine din faptele din text.' }, s: { obiecte: ARICI } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum aplici totul. Ascultă textul Grădina doamnei Elena. În fiecare dimineață, doamna Elena ieșea în grădină cu stropitoarea. Vorbea cu trandafirii ca și cu niște prieteni. Vecinii se opreau la gard să privească florile.', s: { obiecte: lumina(E1, ['e0', 'e1', 'e2', 'e3']) } },
  { c: 'B', q: { text: 'Ce deduci despre doamna Elena?', var: ['iubește florile', 'nu-i plac florile', 'nu iese niciodată din casă'], corect: 'iubește florile', bine: 'Bravo! Le udă în fiecare dimineață și vorbește cu ele ca și cu niște prieteni.', rau: 'Indiciile: le udă în fiecare dimineață și vorbește cu trandafirii ca și cu prietenii. Deci iubește florile.' }, s: { obiecte: lumina(E1, ['e1', 'e2']) } },
  { c: 'B', poza: 'arata', t: 'Ascultă mai departe. Când doamna Elena a plecat o săptămână, Luca, băiatul vecinilor, a udat grădina în fiecare seară. La întoarcere, ea i-a dăruit lui Luca primul trandafir înflorit.', s: { obiecte: lumina(E2, ['e4', 'e5', 'e6', 'e7', 'e8']) } },
  { c: 'B', q: { text: 'Cum este Luca?', var: ['săritor și de încredere', 'leneș', 'supărăcios'], corect: 'săritor și de încredere', bine: 'Corect! A udat grădina în fiecare seară, fără să lipsească o zi.', rau: 'Luca a udat grădina în fiecare seară. Cine face asta este săritor și de încredere.' }, s: { obiecte: lumina(E2, 'e6') } },
  { c: 'B', q: { text: 'De ce i-a dăruit doamna Elena trandafirul?', var: ['ca să-i mulțumească', 'ca să scape de el', 'pentru că i se uscase'], corect: 'ca să-i mulțumească', bine: 'Bravo! A ales chiar primul trandafir înflorit: un dar de mulțumire.', rau: 'Luca a avut grijă de grădina ei. Trandafirul este un dar de mulțumire.' }, s: { obiecte: lumina(E2, ['e7', 'e8']) } },
  { c: 'B', q: { text: 'Ce concluzie tragi din tot textul?', var: ['Binele făcut cu drag este prețuit.', 'Toți vecinii udă grădini.', 'Trandafirii sunt cele mai frumoase flori.'], corect: 'Binele făcut cu drag este prețuit.', bine: 'Excelent! Ai pus cap la cap tot textul.', rau: 'Toți este o capcană, iar cele mai frumoase este o părere. Concluzia: binele făcut cu drag este prețuit.' }, s: { obiecte: E2 } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['A deduce: aflu ce textul nu spune direct.', 'Deducția: indiciile din text plus ce știu din viață.', 'Deduc ce simte, cum este, cine a făcut, de ce, unde și când.', 'Verific: De unde știu? Arăt indiciul în text.', 'Concluzia: ideea care reiese din tot textul.', 'O încep cu deci, așadar, prin urmare.', 'Concluzia nu exagerează și nu este o părere.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['A deduce: a afla din indicii.', 'Deducția: ce am aflat din indicii.', 'Concluzia: ideea care reiese din tot textul.', 'Spus direct: scris chiar în text.', 'Inventat: nu apare în text și nu se poate deduce.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'A deduce înseamnă a afla ceva ce textul nu spune direct, pornind de la indicii.',
    'Deducția se sprijină pe indiciile din text și pe ce știm din viață.',
    'Putem deduce ce simte un personaj, cum este, cine a făcut ceva, de ce, ce s-a întâmplat înainte, unde și când.',
    'O informație poate fi spusă direct, dedusă sau inventată. Verificăm cu întrebarea „De unde știu?”.',
    'Concluzia este ideea care reiese din tot textul. O începem cu „deci”, „așadar”, „prin urmare”.',
    'Concluzia nu adaugă ce nu scrie în text: atenție la „toți”, „toate”, „mereu”, „niciodată”.',
    'Concluzia vine din fapte, nu din părerea noastră.',
  ],
  cuvinte: [
    { cuvant: 'a deduce', sens: 'a afla ceva din indicii, fără să fie spus direct' },
    { cuvant: 'deducție', sens: 'ceea ce am aflat din indicii' },
    { cuvant: 'concluzie', sens: 'ideea care reiese din tot textul' },
    { cuvant: 'indiciu', sens: 'informație din text care ne ajută să ne dăm seama de ceva' },
  ],
  intrebari: [
    { q: '„Dan a intrat tremurând, cu nasul roșu și cu zăpadă pe căciulă.” Ce deduci?', r: 'Afară este frig și ninge (Dan vine din frig).' },
    { q: 'Prin ce se deosebește deducția de predicție?', r: 'Predicția spune ce va urma; deducția descoperă ce e ascuns acum în text.' },
    { q: 'Cu ce cuvinte putem începe o concluzie?', r: 'deci, așadar, prin urmare, în concluzie' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Deducem din indiciile din text și din ce știm din viață.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce înseamnă a deduce?', null, 'a afla din indicii ce nu e spus direct', ['a copia textul', 'a ghici la noroc']),
    e('Ce este o concluzie?', null, 'ideea care reiese din tot textul', ['primul rând din text', 'o întrebare'], 'Concluzia adună tot ce am aflat din text.'),
    e('Cu ce cuvânt începem adesea o concluzie?', null, 'deci', ['dar', 'deodată'], 'Deci, așadar, prin urmare anunță o concluzie.'),
    e('Elena intră cu nasul roșu și își freacă palmele înghețate. Cum e afară?', null, 'frig', ['cald', 'zăpușeală'], 'Nasul roșu și palmele înghețate sunt indiciile.'),
    // mediu
    e('Prin ce se deosebește predicția de deducție?', null, 'predicția privește ce urmează', ['sunt același lucru', 'deducția e inventată'], 'Predicția spune ce va urma, deducția descoperă ce e ascuns acum.'),
    e('Cristi a deschis cadoul și a început să sară prin casă. Cum se simte?', null, 'foarte bucuros', ['speriat', 'plictisit'], 'Săriturile prin casă sunt indiciul.'),
    e('Pe masă sunt coji de nucă, iar veverița are obrajii plini. Cine a spart nucile?', null, 'veverița', ['bunicul', 'vântul'], 'Obrajii plini sunt indiciul.'),
    e('Ce face o deducție mai sigură?', null, 'mai multe indicii care se potrivesc', ['un singur indiciu', 'niciun indiciu'], 'Un singur indiciu ne poate păcăli.'),
    e('„Gheața lucea pe lac, iar copiii patinau.” Când se petrece întâmplarea?', 'Gheața lucea pe lac, iar copiii patinau. Când se petrece întâmplarea?', 'iarna', ['vara', 'primăvara'], 'Gheața pe lac este indiciul.'),
    // de gândire
    e('Veverița strânge toamna alune și le ascunde. Care concluzie e prea mare?', null, 'toate animalele fac provizii', ['veverița se pregătește de iarnă'], 'Concluzia rămâne la ce spune textul, fără toți sau toate.'),
    e('Care este o părere, nu o concluzie?', null, 'Mierla cântă cel mai frumos.', ['Mierla își face cuibul primăvara.', 'Mierla hrănește puii cu viermi.'], 'Părerea spune ce îmi place mie; concluzia vine din fapte.'),
    e('„Andrei are un cățel.” Textul nu pomenește niciun cățel. Ce fel de informație este?', 'Andrei are un cățel. Textul nu pomenește niciun cățel. Ce fel de informație este?', 'inventată', ['spusă direct', 'dedusă'], 'Dacă nu poți arăta niciun indiciu în text, e invenție.'),
    e('Ana a împărțit sandvișul cu o colegă care își uitase pachetul. Ce deduci despre Ana?', null, 'e generoasă', ['e zgârcită', 'e somnoroasă'], 'Trăsătura o deducem din fapta personajului.'),
    e('Pe zăpadă se văd urme mici de lăbuțe, care duc spre o scorbură. Ce deduci?', null, 'un animal mic s-a ascuns acolo', ['a trecut un elefant', 'a plouat ieri'], 'Urmele mici și scorbura sunt indiciile.'),
  ];
}
