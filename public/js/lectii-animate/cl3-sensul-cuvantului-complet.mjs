// Limba și literatura română, clasa a III-a: sensul unui cuvânt nou, dedus din mesaj, pe larg – contextul (cuvintele
// din jur); cinci feluri de indicii: explicația (adică, cu alte cuvinte), sinonimul alăturat, opusul (dar, ci),
// exemplul (cum ar fi), situația (cauza și urmarea); verificarea prin înlocuire; cuvintele cu mai multe sensuri
// (broasca, a ține, a lua); capcane: sensul cel mai cunoscut în locul celui din mesaj, oprirea prea devreme,
// cuvintele care sună asemănător; aplicăm pe un text cu cuvinte vechi (ogradă, țanțoș, cofă), dicționarul (ordinea
// alfabetică după a doua literă) și folosirea cuvântului nou într-o propoziție proprie.
// Text original: „Ograda bunicii”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sensul-cuvantului-complet', baza: 'cl3-sensul-cuvantului', titlu: 'Ce înseamnă cuvântul? Indiciile din mesaj', icon: '🕵️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-sensul-cuvantului'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// propoziția de pe tablă: una sau două rânduri (separate cu „|”), apoi sensul găsit și o imagine
const prop = (w) => w.split('|').map((r, i, t) => ({ k: `pr${i}`, w: r.trim(), box: true, m: 21, x: 312, y: t.length === 1 ? 100 : 75 + i * 58 }));
const sens = (w, y = 225) => ({ k: 'cv', w, box: true, bg: '#bbf7d0', m: 24, x: 312, y });
const poza = (e, y = 330) => ({ k: 'em', e, x: 312, y, m: 70 });
const scena = (p, s, e) => ({ obiecte: [...prop(p), ...(s ? [sens(s)] : []), ...(e ? [poza(e)] : [])] });

const INDICII = coloanaCuv([
  ['i1', 'explicația: adică, cu alte cuvinte'],
  ['i2', 'sinonimul de alături'],
  ['i3', 'opusul: dar, ci, însă'],
  ['i4', 'exemplul: cum ar fi, de exemplu'],
  ['i5', 'situația: ce se întâmplă, de ce'],
], 70, { m: 20, bg: '#e0f2fe' }, 64);
const indiciu = (k) => cu(INDICII, k, { lumina: true, bg: '#fde68a' });
const BROASCA = [
  { k: 'b1', w: 'Broasca sare în lac.', box: true, m: 22, x: 200, y: 110 },
  { k: 'b1e', e: '🐸', x: 200, y: 200, m: 60 },
  { k: 'b1s', w: 'animalul', box: true, bg: '#bbf7d0', m: 20, x: 200, y: 290 },
  { k: 'b2', w: 'Am încuiat broasca ușii.', box: true, m: 22, x: 440, y: 110 },
  { k: 'b2e', e: '🔒', x: 440, y: 200, m: 60 },
  { k: 'b2s', w: 'încuietoarea', box: true, bg: '#bbf7d0', m: 20, x: 440, y: 290 },
];
const OGRADA = [
  { k: 'titlu', w: 'Ograda bunicii', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['o0', 'În ograda bunicii, găinile scurmau după grăunțe.'],
    ['o1', 'Cocoșul, țanțoș, se plimba printre ele ca un împărat.'],
    ['o2', 'Lângă poartă, bunica a pus o cofă plină cu apă rece.'],
  ], 110, { m: 18 }, 64),
];
const DICTIONAR = [
  { k: 'dic', e: '📖', x: 312, y: 70, m: 80 },
  { k: 'd1', w: 'COCOȘ: bărbătușul găinii.', box: true, bg: '#fef3c7', m: 20, x: 312, y: 170 },
  { k: 'd2', w: 'COFĂ: vas de lemn pentru apă, ca o găleată.', box: true, bg: '#fef3c7', m: 20, x: 312, y: 235 },
  { k: 'd3', w: 'COLȚ: locul unde se întâlnesc două margini.', box: true, bg: '#fef3c7', m: 20, x: 312, y: 300 },
  { k: 'dn', w: 'CO-C, CO-F, CO-L: a treia literă hotărăște ordinea', m: 16, c: '#fde68a', x: 312, y: 360 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi suntem detectivi de cuvinte, pe larg. Învățăm cinci feluri de indicii, cum verificăm sensul găsit și cum folosim dicționarul.' },
  { c: 'C', poza: 'gandeste', t: 'Când dau de un cuvânt nou, de obicei îl sar. E bine așa?' },
  { c: 'B', poza: 'arata', t: 'Dacă îl sari, poți pierde o parte din mesaj. Ascultă: Drumețul a ajuns la cabană sleit de puteri. Abia se mai ținea pe picioare. Ce înseamnă sleit?', s: scena('Drumețul a ajuns sleit de puteri. | Abia se ținea pe picioare.', null, '🥾') },
  { c: 'C', poza: 'gandeste', t: 'Abia se mai ținea pe picioare… Deci sleit înseamnă fără nicio putere!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai aflat sensul din mesaj. Cuvintele din jurul unui cuvânt formează contextul lui. Contextul ne dă indicii, ca urmele pentru un detectiv.', s: scena('Drumețul a ajuns sleit de puteri. | Abia se ținea pe picioare.', 'sleit = fără putere, foarte ostenit', '🥾') },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Sensul unui cuvânt este înțelesul lui. În texte găsim cinci feluri de indicii pentru sens. Le luăm pe rând.', s: { obiecte: INDICII } },
  { c: 'B', poza: 'arata', t: 'Primul indiciu: explicația. Ea vine după adică sau cu alte cuvinte. Vulpea s-a ascuns în vizuină, adică în casa ei de sub pământ.', s: { obiecte: indiciu('i1') } },
  { c: 'B', poza: 'arata', t: 'Al doilea: sinonimul de alături. Lângă cuvântul nou stă unul cunoscut, cu același înțeles. Copilul era sfios, rușinos, și nu voia să vorbească în fața clasei.', s: { obiecte: indiciu('i2') } },
  { c: 'B', q: { text: 'Copilul era sfios, rușinos, și nu voia să vorbească. Ce înseamnă sfios?', rostit: null, var: ['rușinos', 'vesel', 'grăbit'], corect: 'rușinos', bine: 'Bravo! Sinonimul stătea chiar alături, după virgulă: rușinos.', rau: 'Uită-te la cuvântul de alături: sfios, rușinos. Au același înțeles.' }, s: scena('Copilul era sfios, rușinos, | și nu voia să vorbească.', null, '🙈') },
  { c: 'B', poza: 'arata', t: 'Al treilea: opusul. Cuvintele dar, ci sau însă anunță ceva contrar. Ieri, Mihai era vesel, dar azi era posomorât. Posomorât este opusul lui vesel: trist, abătut.', s: { obiecte: indiciu('i3') } },
  { c: 'B', q: { text: 'Nu era leneș, ci sârguincios. Ce înseamnă sârguincios?', rostit: null, var: ['harnic', 'leneș', 'fricos'], corect: 'harnic', bine: 'Corect! Cuvântul ci ne-a anunțat opusul lui leneș, adică harnic.', rau: 'Ci anunță opusul. Opusul lui leneș este harnic: sârguincios înseamnă harnic.' }, s: scena('Nu era leneș, ci sârguincios.', null, '🐝') },
  { c: 'B', poza: 'arata', t: 'Al patrulea: exemplul. După cum ar fi sau de exemplu vin exemple. În pădure trăiesc multe rozătoare, cum ar fi veverițele și șoarecii. Deci rozătoarele sunt animale care rod cu dinții din față.', s: { obiecte: indiciu('i4') } },
  { c: 'B', poza: 'arata', t: 'Al cincilea: situația. Ne gândim ce se întâmplă și de ce. Ca la sleit: drumețul abia se ținea pe picioare, deci era foarte ostenit.', s: { obiecte: indiciu('i5') } },
  { c: 'B', q: { text: 'Florile s-au ofilit, pentru că nu le-a udat nimeni. Ce înseamnă s-au ofilit?', rostit: null, var: ['au început să se usuce', 'au înflorit', 'au crescut'], corect: 'au început să se usuce', bine: 'Bravo! Florile neudate își lasă capul în jos și încep să se usuce. Situația ne-a dat indiciul.', rau: 'Gândește-te la situație: florile nu au primit apă. Atunci încep să se usuce, adică se ofilesc.' }, s: scena('Florile s-au ofilit, | pentru că nu le-a udat nimeni.', null, '🥀') },
  { c: 'B', poza: 'arata', t: 'Cum știm că am ghicit bine? Facem proba înlocuirii: punem sensul găsit în locul cuvântului. Florile au început să se usuce, pentru că nu le-a udat nimeni. Propoziția are sens, deci e bine!', s: scena('Florile au început să se usuce, | pentru că nu le-a udat nimeni.', 'proba înlocuirii: are sens!', '🥀') },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu. Pe masă era un ulcior cu apă rece. Bunicul a turnat din el în pahare. Ce poate fi un ulcior?', s: scena('Pe masă era un ulcior. | Bunicul a turnat din el în pahare.', null, '🏺') },
  { c: 'C', poza: 'gandeste', t: 'Un ulcior… e un pahar mai mare?' },
  { c: 'B', poza: 'arata', t: 'Aproape! Dar bunicul a turnat din ulcior în pahare, deci ulciorul nu e pahar. Este un vas de lut, cu toartă, pentru apă. Proba: pe masă era un vas de lut cu apă rece. Are sens!', s: scena('Pe masă era un ulcior. | Bunicul a turnat din el în pahare.', 'ulcior = vas de lut, cu toartă', '🏺') },
  { c: 'B', q: { text: 'Bunica și-a legat pe cap o năframă înflorată. Ce este năframa?', rostit: null, var: ['o basma', 'o pălărie', 'o geantă'], corect: 'o basma', bine: 'Corect! Indiciul: și-a legat-o pe cap. O pălărie nu se leagă, iar o geantă nu stă pe cap.', rau: 'Indiciul este: și-a legat-o pe cap. Ce legăm pe cap? O basma. Năframa este o basma.' }, s: scena('Bunica și-a legat pe cap o năframă înflorată.', null, '👵') },
  { c: 'B', poza: 'arata', t: 'Atenție: multe cuvinte au mai multe sensuri. Contextul ne spune pe care îl alegem. Broasca sare în lac: aici e animalul. Am încuiat broasca ușii: aici e încuietoarea.', s: { obiecte: BROASCA } },
  { c: 'B', q: { text: 'Tata a deschis broasca cu o cheie mică. Ce este aici broasca?', rostit: null, var: ['încuietoarea', 'animalul', 'sertarul'], corect: 'încuietoarea', bine: 'Bravo! Cheia este indiciul: cu o cheie deschidem o încuietoare, nu un animal.', rau: 'Indiciul este cheia. Cu o cheie deschidem încuietoarea ușii, numită și broască.' }, s: { obiecte: cu(BROASCA, ['b2', 'b2s'], { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: alegem sensul pe care îl știm cel mai bine, nu pe cel din mesaj. Ploaia a ținut toată ziua. Aici a ținut nu înseamnă a apucat cu mâna.', s: scena('Ploaia a ținut toată ziua.', null, '🌧️') },
  { c: 'B', q: { text: 'Ploaia a ținut toată ziua. Ce înseamnă aici a ținut?', rostit: null, var: ['a durat', 'a apucat', 'a păstrat'], corect: 'a durat', bine: 'Corect! Ploaia nu are mâini. A ținut toată ziua înseamnă a durat toată ziua. Proba: ploaia a durat toată ziua.', rau: 'Ploaia nu poate apuca nimic. Fă proba înlocuirii: ploaia a durat toată ziua. Are sens!' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ne oprim prea devreme. Uneori indiciul vine abia în propoziția următoare. Citim mai departe înainte să hotărâm.', s: scena('Vasile era zgârcit. | Nu dădea nimănui niciun măr din livadă.', null, '🍎') },
  { c: 'B', q: { text: 'Vasile era zgârcit. Nu dădea nimănui niciun măr din livadă. Ce înseamnă zgârcit?', rostit: null, var: ['nu împarte nimic', 'foarte darnic', 'foarte bătrân'], corect: 'nu împarte nimic', bine: 'Bravo! Indiciul era în propoziția a doua: nu dădea nimănui nimic.', rau: 'Citește și propoziția a doua: nu dădea nimănui niciun măr. Zgârcitul nu împarte nimic.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cuvintele care sună asemănător. Ciobanul a mânat oile spre stână. Mânat seamănă cu mâncat, dar ciobanul nu mănâncă oile! A mâna înseamnă a conduce animalele din urmă.', s: scena('Ciobanul a mânat oile spre stână.', 'a mâna = a conduce animalele', '🐑') },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum un text cu cuvinte mai vechi, cum găsești în povești. În ograda bunicii, găinile scurmau după grăunțe. Cocoșul, țanțoș, se plimba printre ele ca un împărat. Lângă poartă, bunica a pus o cofă plină cu apă rece.', s: { obiecte: OGRADA } },
  { c: 'B', q: { text: 'Ce este ograda?', rostit: null, var: ['curtea', 'camera', 'pădurea'], corect: 'curtea', bine: 'Corect! Găinile și poarta sunt indiciile: găinile scurmă în curte, iar curtea are poartă.', rau: 'Găinile scurmă afară, în curte, iar lângă poartă stă cofa. Ograda este curtea casei.' }, s: { obiecte: cu(OGRADA, ['o0', 'o2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cocoșul, țanțoș, se plimba ca un împărat. Ce înseamnă țanțoș?', rostit: null, var: ['mândru', 'speriat', 'ostenit'], corect: 'mândru', bine: 'Bravo! Un împărat merge cu capul sus, mândru. Țanțoș înseamnă mândru, fudul.', rau: 'Indiciul este comparația: ca un împărat. Împăratul merge cu capul sus. Țanțoș înseamnă mândru.' }, s: { obiecte: cu(OGRADA, 'o1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru cofă, indiciile nu ajung: e plină cu apă, dar poate fi o găleată, un butoi sau o oală. Deschidem dicționarul. Cuvintele stau în ordine alfabetică: întâi după prima literă, apoi după a doua, apoi după a treia.', s: { obiecte: DICTIONAR } },
  { c: 'B', poza: 'arata', t: 'Cocoș, cofă și colț încep toate cu co. Atunci hotărăște a treia literă: litera C, apoi F, apoi L. Găsim: cofă, vas de lemn pentru apă, ca o găleată.', s: { obiecte: cu(DICTIONAR, 'd2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Ca să nu-l uit, îl folosesc și eu: La stână, ciobanul bea apă rece dintr-o cofă.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Un cuvânt nou devine al tău când îl folosești în propozițiile tale.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum aflăm sensul unui cuvânt.', s: { obiecte: [], card: { titlu: '⭐ Sensul cuvântului', randuri: ['Contextul este mesajul din jurul cuvântului.', 'Indiciile: explicația, sinonimul, opusul, exemplul și situația.', 'Verificăm prin înlocuire: propoziția trebuie să aibă sens.', 'Un cuvânt poate avea mai multe sensuri; alegem după mesaj.', 'Dicționarul are cuvintele în ordine alfabetică.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută indicii în cuvintele din jur, apoi fă proba înlocuirii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Bunicul a adus o găleată plină ochi, adică plină până sus. Ce înseamnă plină ochi?', null, 'plină până sus', ['pe jumătate', 'goală'], 'După adică vine explicația.'),
    b('Unde găsim sigur sensul unui cuvânt?', null, 'în dicționar', ['în orar', 'în cuprins']),
    b('Cățelul era zburdalnic, jucăuș, și nu stătea locului. Ce înseamnă zburdalnic?', null, 'jucăuș', ['somnoros', 'trist'], 'Uită-te la cuvântul de alături, cu același înțeles.'),
    // mediu
    e('Nu era fricos, ci cutezător. Ce înseamnă cutezător?', null, 'curajos', ['fricos', 'grăbit'], 'Ci anunță opusul lui fricos.'),
    e('Iarba s-a uscat, pentru că seceta a ținut toată vara. Ce este seceta?', null, 'lipsa ploii', ['o ploaie mare', 'o furtună'], 'Gândește-te la situație: de ce se usucă iarba?'),
    e('Sora mea a luat notă mare la test. Ce înseamnă aici a luat?', null, 'a primit', ['a apucat', 'a furat'], 'Alegem sensul potrivit mesajului, nu pe cel mai cunoscut.'),
    // de gândire
    e('Care cuvânt vine primul în dicționar: mere, masă sau mic?', null, 'masă', ['mere', 'mic'], 'Toate încep cu litera M. Uită-te la a doua literă.'),
    e('Ciobanul a mânat oile spre stână. Ce înseamnă a mânat?', null, 'a condus', ['a mâncat', 'a spălat'], 'Mânat seamănă cu mâncat, dar contextul arată altceva: ciobanul duce oile.'),
  ];
}
