// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre sensul unui cuvânt aflat din
// context – ce știm deja (sensul = înțelesul, cuvinte cu sens asemănător și cu sens opus, dicționarul); ce este
// contextul (cuvintele din jur și situația: unde suntem, cine vorbește, despre ce) și ce înseamnă a deduce sensul;
// felurile de indicii (explicația după „adică”, exemplele, opusul, situația, forma cuvântului); ascultăm până la
// capăt (indiciul vine uneori după cuvânt); cuvintele cu aceeași formă și sensuri diferite (contextul alege sensul);
// explicăm sensul în trei feluri și facem proba înlocuirii; capcane (sensul cel mai cunoscut, expresiile, explicația
// vagă sau în cerc; când indiciile nu ajung, întrebăm sau căutăm în dicționar); aplicăm pe mesajul unui ghid.
// Programa: CS 1.2 „deducerea sensului unui cuvânt prin raportare la mesajul audiat; explicarea sensului”.
// Mesaje originale, de Bipo. Variantele De bază și Completă: cl4-sensul-din-context(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sensul-din-context-integral', baza: 'cl4-sensul-din-context', titlu: 'Sensul unui cuvânt aflat din context', icon: '🔍', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-sensul-din-context'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este contextul', 'Felurile de indicii', 'Ascultăm până la capăt', 'Un cuvânt, mai multe sensuri', 'Explicăm sensul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const C_G = '#fde68a', C_V = '#bbf7d0', C_A = '#bfdbfe', C_R = '#fecdd3', C_C = '#e0f2fe';
const em = (e, x = 312, y = 110, m = 90, k = 'em') => ({ k, e, x, y, m });
const box = (k, w, y, bg = C_G, m = 22, x = 312, l) => ({ k, w, box: true, bg, m, x, y, ...(l ? { l } : {}) });
// mesajul ascultat: sursa (emoji + loc) și unul sau două rânduri (separate cu „|”), apoi, opțional, sensul găsit
const mesaj = (e, loc, w, sens = null) => ({
  obiecte: [
    { k: 'sursa', e, l: loc, x: 312, y: 55, m: 56 },
    ...w.split('|').map((r, i, t) => box(`r${i}`, r.trim(), t.length === 1 ? 165 : 145 + i * 58, '#fffbea', 20)),
    ...(sens ? [box('sens', sens, 315, C_V, 21)] : []),
  ],
});
const BIBLIO = 'Vă rog să vorbiți în șoaptă. | Aici, liniștea este obligatorie.';
const STIM = [
  box('s1', 'sensul = înțelesul cuvântului', 80, C_G, 24),
  box('s2', 'sens asemănător: a sosi – a ajunge', 170, C_V, 22),
  box('s3', 'sens opus: harnic – leneș', 250, C_R, 22),
  em('📖', 312, 325, 44, 'dic'),
];
const DEF = [
  box('d1', 'CONTEXTUL = cuvintele din jur', 80, C_C, 23),
  box('d2', '+ situația: unde, cine vorbește, despre ce', 150, C_C, 20),
  box('d3', 'A DEDUCE = a afla gândind, din indicii', 250, C_V, 22),
];
const PASII = coloanaCuv([
  ['p1', '1. Mă gândesc unde sunt și cine vorbește.'],
  ['p2', '2. Rețin cuvântul nou și ascult până la capăt.'],
  ['p3', '3. Leg indiciile și deduc sensul.'],
], 110, { m: 21, bg: C_C }, 80);
const AEROPORT = 'Pasagerii pentru zborul spre Iași sunt rugați | să se prezinte la îmbarcare. Avionul pleacă în curând.';
const INDICII = coloanaCuv([
  ['i1', '💬 explicația: adică, sau, cu alte cuvinte'],
  ['i2', '📋 exemplele date în mesaj'],
  ['i3', '↔️ opusul: nu…, dar…'],
  ['i4', '📍 situația: unde suntem, cine vorbește'],
  ['i5', '🧩 forma cuvântului: ne- = nu'],
], 55, { m: 20, bg: C_C }, 64);
const URS = 'Iarna, ursul hibernează, | adică doarme până primăvara.';
const USTENSILE = 'Mama a cumpărat ustensile de bucătărie: | un tel, un polonic și o răzătoare.';
const MATEI = 'Matei e foarte sârguincios, | nu leneș ca motanul lui.';
const NEAST = [
  box('f0', 'Cățelul era neastâmpărat: nu stătea locului.', 80, '#fffbea', 20),
  box('f1', 'ne', 200, C_R, 30, 220), { k: 'f2', w: '+', m: 30, x: 280, y: 200 }, box('f3', 'astâmpărat', 200, C_V, 30, 390),
  box('f4', 'neastâmpărat = care nu stă locului', 310, C_G, 21),
];
const CEAUN = 'Bunica a pus pe foc un ceaun mare, din fontă. | În el a fiert mămăliga pentru toată familia.';
const BROASCA = [
  em('🐸', 160, 90, 70, 'b1'), em('🔒', 464, 90, 70, 'b2'),
  box('b3', 'Broasca a sărit în lac.', 190, '#fffbea', 19, 160), box('b4', 'Cheia s-a înțepenit în broasca ușii.', 190, '#fffbea', 17, 464),
  box('b5', 'animalul', 270, C_V, 20, 160), box('b6', 'încuietoarea', 270, C_V, 20, 464),
];
const LAC = [
  em('🏞️', 160, 90, 70, 'l1'), em('🪑', 464, 90, 70, 'l2'),
  box('l3', 'Lacul de munte era limpede.', 190, '#fffbea', 18, 160), box('l4', 'Tata a dat masa cu lac.', 190, '#fffbea', 18, 464),
  box('l5', 'apă între maluri', 270, C_V, 20, 160), box('l6', 'strat lucios', 270, C_V, 20, 464),
];
const FELURI = coloanaCuv([
  ['e1', 'un cuvânt cu sens asemănător: sârguincios = harnic'],
  ['e2', 'opusul, cu nu: neastâmpărat = care nu stă locului'],
  ['e3', 'este un… care…: ceaunul este un vas în care…'],
], 100, { m: 18, bg: C_C }, 85);
const PANA = 'Mașina tatei a făcut pană pe drum, | așa că am chemat un mecanic.';
const UMAR = 'La curățenia din parc, toți copiii au pus umărul, | așa că am terminat repede.';
const CERC = [
  { ...box('x1', 'Ceaunul e ceva de bucătărie.', 80, '#fffbea', 21), tai: true },
  { ...box('x2', 'Îmbarcarea e când te îmbarci.', 160, '#fffbea', 21), tai: true },
  box('x3', 'Îmbarcarea este urcarea pasagerilor în avion.', 260, C_V, 20),
];
const GHID = [
  { k: 'tt', w: 'Ghidul din rezervația naturală', x: 312, y: 36, m: 24, c: C_G },
  ...coloanaCuv([
    ['g0', 'Bine ați venit în rezervația naturală!'],
    ['g1', 'Aici, plantele și animalele sunt ocrotite de lege.'],
    ['g2', 'Este interzis să rupeți flori'],
    ['g3', 'sau să hrăniți animalele.'],
    ['g4', 'Pe stânci veți vedea capre negre.'],
  ], 95, { m: 18 }, 56),
  em('🐐', 312, 360, 40, 'cp'),
];
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: C_G });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre cum aflăm sensul unui cuvânt din context, mai ales când ascultăm pe cineva vorbind.', s: { obiecte: [em('🔍', 312, 170, 120)] } },
  { c: 'B', poza: 'arata', t: 'Suntem la bibliotecă. Bibliotecara spune: Vă rog să vorbiți în șoaptă. Aici, liniștea este obligatorie. Ce înseamnă obligatorie?', s: mesaj('📚', 'la bibliotecă', BIBLIO) },
  { c: 'C', poza: 'gandeste', t: 'Cred că liniștea trebuie păstrată neapărat. Suntem la bibliotecă, iar ea ne roagă să vorbim în șoaptă.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Obligatoriu înseamnă ceva ce trebuie făcut neapărat. Ai aflat sensul din context. Azi învățăm cum se face asta, pas cu pas.', s: mesaj('📚', 'la bibliotecă', BIBLIO, 'obligatorie = care trebuie respectată neapărat') },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Sensul unui cuvânt este înțelesul lui. Unele cuvinte au sens asemănător, ca a sosi și a ajunge. Altele au sens opus, ca harnic și leneș.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Când nu știm un cuvânt, îl putem căuta în dicționar. Dar nu avem mereu un dicționar la noi, mai ales când ascultăm pe cineva vorbind.', s: { obiecte: lumina(STIM, 'dic') } },
  { c: 'B', q: { text: 'Care cuvânt are sens asemănător cu „a sosi”?', rostit: 'Care cuvânt are sens asemănător cu a sosi?', var: ['a ajunge', 'a pleca', 'a dormi'], corect: 'a ajunge', bine: 'Corect! Trenul a sosit, trenul a ajuns: înseamnă același lucru.', rau: 'A pleca are sens opus. A sosi și a ajunge au sens asemănător.' }, s: { obiecte: lumina(STIM, 's2') } },
  { c: 'B', q: { text: 'Care cuvânt are sens opus lui „harnic”?', rostit: 'Care cuvânt are sens opus lui harnic?', var: ['leneș', 'muncitor', 'vesel'], corect: 'leneș', bine: 'Bravo! Harnic și leneș au sensuri opuse.', rau: 'Muncitor are sens asemănător cu harnic. Opusul lui harnic este leneș.' }, s: { obiecte: lumina(STIM, 's3') } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu am dicționar? Cum aflu ce înseamnă un cuvânt nou?' },

  // Ce este contextul
  { cap: 2, c: 'B', poza: 'arata', t: 'Îl afli din context. Contextul înseamnă cuvintele din jurul cuvântului nou, dar și situația: unde suntem, cine vorbește și despre ce.', s: { obiecte: DEF.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'A deduce sensul înseamnă a-l afla gândind, pornind de la indiciile din context. Când ascultăm, nu putem da pagina înapoi. De aceea lucrăm în trei pași.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Suntem la aeroport. Se aude un anunț: Pasagerii pentru zborul spre Iași sunt rugați să se prezinte la îmbarcare. Avionul pleacă în curând.', s: mesaj('✈️', 'la aeroport', AEROPORT) },
  { c: 'B', q: { text: 'Ce înseamnă îmbarcare?', var: ['urcarea în avion', 'coborârea din tren', 'cumpărarea unui bilet'], corect: 'urcarea în avion', bine: 'Bravo! Suntem la aeroport, avionul pleacă în curând, deci pasagerii trebuie să urce în el.', rau: 'Leagă indiciile: suntem la aeroport, iar avionul pleacă în curând. Îmbarcarea este urcarea în avion.' }, s: mesaj('✈️', 'la aeroport', AEROPORT, 'îmbarcare = urcarea în avion') },
  { c: 'B', q: { text: 'Ce te-a ajutat să afli sensul cuvântului îmbarcare?', var: ['locul și anunțul despre avion', 'numele orașului', 'vocea care anunță'], corect: 'locul și anunțul despre avion', bine: 'Corect! Situația și cuvintele din jur sunt contextul.', rau: 'Numele orașului nu ne spune ce e îmbarcarea. Ne ajută locul, aeroportul, și vestea că avionul pleacă.' }, s: { obiecte: DEF } },

  // Felurile de indicii
  { cap: 3, c: 'B', poza: 'arata', t: 'Contextul ne dă mai multe feluri de indicii. Le luăm pe rând.', s: { obiecte: INDICII } },
  { c: 'B', poza: 'arata', t: 'Primul: explicația chiar din mesaj, după cuvintele adică, sau, cu alte cuvinte. Ascultă: Iarna, ursul hibernează, adică doarme până primăvara.', s: mesaj('🐻', 'adică…', URS) },
  { c: 'B', q: { text: 'Ce înseamnă „hibernează”?', rostit: 'Ce înseamnă hibernează?', var: ['doarme toată iarna', 'vânează noaptea', 'înoată în râu'], corect: 'doarme toată iarna', bine: 'Bravo! Explicația a venit imediat, după cuvântul adică.', rau: 'Ascultă ce vine după adică: doarme până primăvara. Deci hibernează înseamnă doarme toată iarna.' }, s: mesaj('🐻', 'adică…', URS, 'a hiberna = a dormi toată iarna') },
  { c: 'B', poza: 'arata', t: 'Al doilea: exemplele. Mama a cumpărat ustensile de bucătărie: un tel, un polonic și o răzătoare. Exemplele ne arată ce fel de lucruri sunt ustensilele.', s: mesaj('🥄', 'exemplele', USTENSILE) },
  { c: 'B', q: { text: 'Ce sunt ustensilele de bucătărie?', var: ['obiecte cu care lucrăm la bucătărie', 'alimente proaspete', 'mobile de bucătărie'], corect: 'obiecte cu care lucrăm la bucătărie', bine: 'Corect! Telul, polonicul și răzătoarea sunt obiecte cu care lucrăm când gătim.', rau: 'Uită-te la exemple: tel, polonic, răzătoare. Nu se mănâncă și nu sunt mobile. Sunt obiecte cu care lucrăm la bucătărie.' }, s: mesaj('🥄', 'exemplele', USTENSILE, 'ustensile = obiecte de lucru') },
  { c: 'B', poza: 'arata', t: 'Al treilea: opusul. Matei e foarte sârguincios, nu leneș ca motanul lui. Cuvântul nu ne arată că sârguincios este opusul lui leneș. Deci înseamnă harnic.', s: mesaj('🐈', 'opusul', MATEI, 'sârguincios = harnic') },
  { c: 'B', poza: 'arata', t: 'Al patrulea: forma cuvântului. Cățelul era neastâmpărat: nu stătea locului. În neastâmpărat se ascunde ne, care înseamnă nu. Restul mesajului ne dă dreptate.', s: { obiecte: NEAST.filter((o) => o.k !== 'f4') } },
  { c: 'B', q: { text: 'Ce înseamnă „neastâmpărat”?', rostit: 'Ce înseamnă neastâmpărat?', var: ['care nu stă locului', 'foarte somnoros', 'foarte mic'], corect: 'care nu stă locului', bine: 'Bravo! Ai folosit două indicii: ne de la început și mesajul nu stătea locului.', rau: 'Ne înseamnă nu, iar mesajul spune că nu stătea locului. Neastâmpărat înseamnă care nu stă locului.' }, s: { obiecte: NEAST } },

  // Ascultăm până la capăt
  { cap: 4, c: 'B', poza: 'arata', t: 'Uneori, indiciul vine abia după cuvântul nou. De aceea ascultăm până la capăt. Bunica a pus pe foc un ceaun mare, din fontă. În el a fiert mămăliga pentru toată familia.', s: mesaj('🔥', 'la bunica', CEAUN) },
  { c: 'B', q: { text: 'Ce este ceaunul?', var: ['un vas în care se fierbe mâncarea', 'un scaun de lemn', 'o lingură mare'], corect: 'un vas în care se fierbe mâncarea', bine: 'Corect! Indiciul a venit în a doua propoziție: în el a fiert mămăliga.', rau: 'Ascultă și a doua propoziție: în el a fiert mămăliga. Ceaunul este un vas în care se fierbe mâncarea.' }, s: mesaj('🔥', 'la bunica', CEAUN, 'ceaunul = vas de fontă pentru fiert') },
  { c: 'C', poza: 'bucuros', t: 'Dacă mă opream după prima propoziție, nu știam! A doua m-a ajutat.' },
  { c: 'B', poza: 'arata', t: 'Așa e. Ascultătorul atent ține minte cuvântul nou și așteaptă indiciul. Apoi leagă toate indiciile între ele.', s: { obiecte: cu(PASII, 'p2', { lumina: true, bg: C_G }) } },

  // Un cuvânt, mai multe sensuri
  { cap: 5, c: 'B', poza: 'arata', t: 'Unele cuvinte se scriu și se spun la fel, dar au sensuri diferite. Contextul ne arată sensul potrivit. Broasca a sărit în lac. Cheia s-a înțepenit în broasca ușii.', s: { obiecte: BROASCA.filter((o) => !['b5', 'b6'].includes(o.k)) } },
  { c: 'B', q: { text: '„Cheia s-a înțepenit în broasca ușii.” Ce este aici broasca?', rostit: 'Cheia s-a înțepenit în broasca ușii. Ce este aici broasca?', var: ['încuietoarea ușii', 'un animal mic', 'o cheie veche'], corect: 'încuietoarea ușii', bine: 'Bravo! Cheia și ușa ne arată sensul: broasca este încuietoarea.', rau: 'Cuvintele din jur sunt cheia și ușa. Aici broasca este încuietoarea ușii, nu animalul.' }, s: { obiecte: BROASCA } },
  { c: 'B', poza: 'arata', t: 'Și cuvântul lac are două sensuri. Lacul de munte era limpede. Tata a dat masa cu lac, iar acum ea strălucește.', s: { obiecte: LAC.filter((o) => !['l5', 'l6'].includes(o.k)) } },
  { c: 'B', q: { text: '„Tata a dat masa cu lac.” Ce este aici lacul?', rostit: 'Tata a dat masa cu lac. Ce este aici lacul?', var: ['un strat lucios pentru lemn', 'o apă înconjurată de uscat', 'un fel de masă'], corect: 'un strat lucios pentru lemn', bine: 'Corect! Masa strălucește după ce a fost dată cu lac.', rau: 'O masă nu poate fi dată cu apă de lac. Aici lacul este un strat lucios, pentru lemn.' }, s: { obiecte: LAC } },
  { c: 'B', q: { text: 'În care propoziție „toc” înseamnă partea de jos a pantofului?', rostit: 'În care propoziție toc înseamnă partea de jos a pantofului?', var: ['Pantoful are tocul înalt.', 'Tocul ușii e vopsit alb.', 'Ochelarii stau în toc.'], corect: 'Pantoful are tocul înalt.', bine: 'Bravo! Cuvântul pantoful ne arată sensul.', rau: 'Caută propoziția în care e vorba de pantof: Pantoful are tocul înalt.' }, s: { obiecte: [em('👠', 160, 150, 80, 'p1'), em('🚪', 312, 150, 80, 'p2'), em('👓', 464, 150, 80, 'p3')] } },

  // Explicăm sensul
  { cap: 6, c: 'B', poza: 'arata', t: 'Nu ajunge să înțelegem noi cuvântul. Trebuie să-i putem explica sensul, ca să-l înțeleagă oricine. Avem trei feluri de explicații.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'A treia e cea mai folosită. Spunem întâi ce fel de lucru este, apoi prin ce se deosebește. Ceaunul este un vas de fontă, în care se fierbe mămăliga.', s: { obiecte: cu(FELURI, 'e3', { lumina: true, bg: C_G }) } },
  { c: 'B', poza: 'arata', t: 'Apoi facem proba înlocuirii: punem explicația în locul cuvântului. Matei e foarte harnic, nu leneș ca motanul lui. Propoziția are sens, deci explicația e bună.', s: mesaj('🐈', 'proba înlocuirii', 'Matei e foarte harnic, | nu leneș ca motanul lui.', 'are sens: explicația e bună!') },
  { c: 'B', q: { text: 'Care este cea mai bună explicație pentru ustensile?', var: ['obiecte cu care lucrăm la bucătărie', 'ceva de bucătărie', 'niște ustensile mici'], corect: 'obiecte cu care lucrăm la bucătărie', bine: 'Bravo! Explicația e clară și nu repetă cuvântul.', rau: 'Ceva de bucătărie e prea vag, iar niște ustensile repetă cuvântul. Explicația bună spune clar ce sunt.' }, s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Facem proba înlocuirii la „Câinele era neastâmpărat.” Care propoziție păstrează sensul?', rostit: 'Facem proba înlocuirii la propoziția: Câinele era neastâmpărat. Care propoziție păstrează sensul?', var: ['Câinele nu stătea locului.', 'Câinele era foarte mic.', 'Câinele dormea liniștit.'], corect: 'Câinele nu stătea locului.', bine: 'Corect! Explicația a luat locul cuvântului, iar sensul a rămas același.', rau: 'Neastâmpărat înseamnă care nu stă locului. Doar Câinele nu stătea locului păstrează sensul.' } },
  { c: 'C', poza: 'bucuros', t: 'Explic și eu: obligatoriu înseamnă ceva ce trebuie făcut neapărat. Aici, liniștea trebuie păstrată neapărat. Are sens!' },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: alegem sensul pe care îl știm cel mai bine, nu pe cel din mesaj. Ascultă: Mașina tatei a făcut pană pe drum, așa că am chemat un mecanic.', s: mesaj('🚗', 'pe drum', PANA) },
  { c: 'B', q: { text: 'Ce înseamnă aici „pană”?', rostit: 'Ce înseamnă aici pană?', var: ['o stricăciune a mașinii', 'o pană de pasăre', 'o pană de scris'], corect: 'o stricăciune a mașinii', bine: 'Bravo! Mecanicul este indiciul: el repară mașinile stricate.', rau: 'Nu e pana de pasăre. Am chemat un mecanic, deci mașina s-a stricat. Pana este aici o stricăciune.' }, s: mesaj('🚗', 'pe drum', PANA, 'pană = stricăciune, defect') },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: expresiile. Unele grupuri de cuvinte au un sens doar împreună. La curățenia din parc, toți copiii au pus umărul, așa că am terminat repede.', s: mesaj('🧹', 'în parc', UMAR) },
  { c: 'B', q: { text: 'Ce înseamnă „au pus umărul”?', rostit: 'Ce înseamnă au pus umărul?', var: ['au ajutat', 's-au lovit la umăr', 'au cărat ceva pe umăr'], corect: 'au ajutat', bine: 'Corect! Am terminat repede pentru că toți au ajutat.', rau: 'Expresia nu se înțelege cuvânt cu cuvânt. Am terminat repede pentru că toți au ajutat.' }, s: mesaj('🧹', 'în parc', UMAR, 'a pune umărul = a ajuta') },
  { c: 'B', q: { text: 'Radu tăia frunză la câini în loc să-și facă tema. Ce făcea Radu?', var: ['pierdea vremea', 'hrănea câinii', 'tăia frunze din copac'], corect: 'pierdea vremea', bine: 'Bravo! În loc să-și facă tema, Radu nu făcea nimic folositor.', rau: 'E o expresie. În loc să-și facă tema, Radu pierdea vremea.' }, s: { obiecte: [em('🐕', 230, 150, 90, 'c1'), em('🍃', 400, 150, 80, 'c2')] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: explicația vagă sau în cerc. Ceaunul e ceva de bucătărie e prea vag. Îmbarcarea e când te îmbarci repetă cuvântul. Spunem clar ce este.', s: { obiecte: CERC } },
  { c: 'B', poza: 'arata', t: 'Și dacă indiciile nu ajung? Nu ghicim la întâmplare. Întrebăm politicos ce înseamnă cuvântul sau căutăm mai târziu în dicționar.', s: { obiecte: [em('🙋', 180, 140, 80, 'i1'), em('📖', 444, 140, 80, 'i2'), box('i3', 'întrebăm politicos', 270, C_C, 21, 180), box('i4', 'căutăm în dicționar', 270, C_C, 21, 444)] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Suntem în excursie, într-o rezervație naturală. Ascultă ghidul: Aici, plantele și animalele sunt ocrotite de lege. Este interzis să rupeți flori sau să hrăniți animalele. Pe stânci veți vedea capre negre.', s: { obiecte: lumina(GHID, ['g1', 'g2', 'g3']) } },
  { c: 'B', q: { text: 'Ce înseamnă „ocrotite”?', rostit: 'Ce înseamnă ocrotite?', var: ['apărate, păzite', 'vândute', 'hrănite de turiști'], corect: 'apărate, păzite', bine: 'Bravo! Legea le apără, de aceea nu avem voie să rupem flori.', rau: 'Ascultă mai departe: nu avem voie să rupem flori. Deci plantele și animalele sunt apărate de lege.' }, s: { obiecte: lumina(GHID, 'g1') } },
  { c: 'B', q: { text: 'Ce înseamnă „interzis”?', rostit: 'Ce înseamnă interzis?', var: ['nu este voie', 'este obligatoriu', 'este ușor'], corect: 'nu este voie', bine: 'Corect! Interzis are sens opus lui permis.', rau: 'Ghidul ne spune ce nu facem: nu rupem flori, nu hrănim animalele. Interzis înseamnă că nu este voie.' }, s: { obiecte: lumina(GHID, ['g2', 'g3']) } },
  { c: 'B', q: { text: 'Ce este o rezervație naturală?', var: ['un loc unde natura este ocrotită', 'un magazin de plante', 'o grădină de legume'], corect: 'un loc unde natura este ocrotită', bine: 'Excelent! Ai pus cap la cap tot mesajul ghidului.', rau: 'Leagă indiciile: plantele și animalele de acolo sunt ocrotite de lege. Rezervația este un loc unde natura e ocrotită.' }, s: { obiecte: GHID } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai dedus sensurile din context, le-ai explicat și le poți verifica. Folosește și tu cuvintele noi, când povestești despre excursie.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Contextul: cuvintele din jur și situația (unde, cine vorbește).', 'Deduc sensul gândind, din indicii.', 'Indicii: adică, exemplele, opusul, situația, forma cuvântului.', 'Ascult până la capăt: indiciul poate veni mai târziu.', 'Același cuvânt poate avea mai multe sensuri; contextul alege.', 'Explic clar și fac proba înlocuirii.', 'Atenție la expresii; dacă nu știu, întreb sau caut în dicționar.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Sensul: înțelesul unui cuvânt.', 'Contextul: cuvintele din jur și situația.', 'A deduce: a afla gândind, din indicii.', 'Expresia: cuvinte care au sens doar împreună.', 'Proba înlocuirii: pun explicația în locul cuvântului.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Sensul unui cuvânt este înțelesul lui.',
    'Contextul înseamnă cuvintele din jurul cuvântului nou și situația: unde suntem, cine vorbește, despre ce.',
    'Indiciile din context: explicația de după „adică”, exemplele, opusul („nu…”), situația, forma cuvântului („ne-” = nu).',
    'Când ascultăm, ținem minte cuvântul nou și ascultăm până la capăt: indiciul poate veni mai târziu.',
    'Același cuvânt poate avea mai multe sensuri (broasca: animalul / încuietoarea). Contextul ne arată sensul potrivit.',
    'Explicăm sensul printr-un cuvânt cu sens asemănător, prin opus cu „nu” sau prin „este un… care…”.',
    'Proba înlocuirii: punem explicația în locul cuvântului; dacă propoziția are sens, explicația e bună.',
    'Expresiile nu se înțeleg cuvânt cu cuvânt („a pune umărul” = a ajuta).',
  ],
  cuvinte: [
    { cuvant: 'context', sens: 'cuvintele din jur și situația în care e folosit un cuvânt' },
    { cuvant: 'a deduce', sens: 'a afla ceva gândind, pornind de la indicii' },
    { cuvant: 'expresie', sens: 'grup de cuvinte care au un sens doar împreună' },
    { cuvant: 'a hiberna', sens: 'a dormi toată iarna (despre unele animale)' },
    { cuvant: 'ustensile', sens: 'obiecte cu care lucrăm, de exemplu la bucătărie' },
    { cuvant: 'rezervație naturală', sens: 'loc unde plantele și animalele sunt ocrotite de lege' },
  ],
  intrebari: [
    { q: '„Ploaia a fost torențială: în câteva minute, străzile s-au umplut de apă.” Ce înseamnă torențială?', r: 'foarte puternică, cu multă apă' },
    { q: 'Ce înseamnă „broasca” în propoziția „Am uns broasca ușii, ca să nu mai scârțâie.”?', r: 'încuietoarea ușii' },
    { q: 'Cum verificăm dacă explicația unui cuvânt este bună?', r: 'Facem proba înlocuirii: punem explicația în locul cuvântului și vedem dacă propoziția are sens.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te unde ești, cine vorbește și ce spun cuvintele din jur.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este contextul unui cuvânt?', null, 'cuvintele din jur și situația', ['prima literă a cuvântului', 'titlul cărții']),
    e('Ce înseamnă a deduce sensul unui cuvânt?', null, 'a-l afla gândind, din indicii', ['a-l copia din carte', 'a-l uita repede']),
    e('La radio: Mâine va fi ger, adică un frig foarte mare. Ce este gerul?', null, 'un frig foarte mare', ['o ploaie de vară', 'un vânt cald'], 'După adică vine explicația.'),
    e('Care cuvânt are sens asemănător cu „a privi”?', 'Care cuvânt are sens asemănător cu a privi?', 'a se uita', ['a asculta', 'a închide'], 'Caută cuvântul care înseamnă același lucru.'),
    // mediu
    e('Rochia era necălcată, plină de cute. Ce înseamnă necălcată?', null, 'care nu a fost călcată', ['foarte nouă', 'foarte scumpă'], 'Desparte cuvântul: ne- la început înseamnă nu.'),
    e('Bunicul are multe unelte: un ciocan, un clește și o rindea. Ce sunt uneltele?', null, 'obiecte cu care lucrăm', ['fructe din grădină', 'jucării vechi'], 'Exemplele ne arată sensul.'),
    e('Ionel nu e fricos, ci foarte cutezător. Ce înseamnă cutezător?', null, 'curajos', ['fricos', 'somnoros'], 'Cuvântul nu ne arată opusul.'),
    e('În care propoziție „lac” înseamnă o apă?', 'În care propoziție lac înseamnă o apă?', 'Rațele înoată pe lac.', ['Unghiile ei au lac roșu.', 'Dulapul e dat cu lac.'], 'Caută propoziția cu rațe și apă.'),
    e('Care este cea mai bună explicație pentru „peșteră”?', 'Care este cea mai bună explicație pentru peșteră?', 'o încăpere naturală în munte sau sub pământ', ['ceva de la munte', 'o peșteră adâncă'], 'O explicație bună nu e vagă și nu repetă cuvântul.'),
    // de gândire
    e('Copiii au plantat puieți de stejar, iar peste ani vor crește copaci înalți. Ce sunt puieții?', null, 'copaci tineri, mici', ['semințe de flori', 'frunze uscate'], 'Ascultă până la capăt: din ei vor crește copaci înalți.'),
    e('Când a aflat vestea, Maria era în al nouălea cer. Cum se simțea?', null, 'foarte fericită', ['foarte tristă', 'în avion'], 'Expresia nu se înțelege cuvânt cu cuvânt.'),
    e('Mihai a stat cu mâinile în sân cât am strâns noi jucăriile. Ce a făcut Mihai?', null, 'nu a ajutat deloc', ['a ajutat mult', 'și-a spălat mâinile'], 'Expresia arată că nu a făcut nimic.'),
    e('„Corul a cântat o notă înaltă, care a răsunat în toată sala.” Ce înseamnă aici notă?', 'Corul a cântat o notă înaltă, care a răsunat în toată sala. Ce înseamnă aici notă?', 'un sunet muzical', ['un calificativ', 'o hârtie scrisă'], 'Același cuvânt poate avea mai multe sensuri: uită-te la cuvintele din jur.'),
    e('Ce faci dacă indiciile din mesaj nu te ajută să afli sensul?', null, 'întreb politicos sau caut în dicționar', ['ghicesc la întâmplare', 'nu mai ascult'], 'Nu ghicim la întâmplare.'),
  ];
}
