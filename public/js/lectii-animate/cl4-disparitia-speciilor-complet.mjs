// Științe ale naturii, clasa a IV-a (varianta Completă): Influența omului asupra mediului de viață – dispariția speciilor,
// pe larg. Specia (se înmulțesc între ele, puii seamănă cu părinții); pe cale de dispariție, dispărută din sălbăticie,
// dispărută; Lista Roșie; dodo și porumbelul călător (și speciile numeroase pot dispărea); vânătoarea cu permis și
// vânătoarea excesivă, braconajul; pescuitul excesiv: sturionii din Dunăre (fac pui târziu, plasele cu ochiuri mici,
// barajele le închid drumul); distrugerea habitatului; exersăm: lacul închipuit (se nasc 20, se prind 50), perioada de
// prohibiție și peștii prea mici; capcanele (o specie dispărută nu mai revine, fiecare specie e o verigă în lanțul trofic,
// animalul ocrotit nu e animal de companie); aplicăm: zimbrul readus în Carpați, castorul readus pe Olt, capra neagră
// ocrotită, pui de sturioni lăsați în Dunăre, ce putem face noi. Varianta De bază: cl4-disparitia-speciilor. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-disparitia-speciilor-complet', baza: 'cl4-disparitia-speciilor', titlu: 'Dispariția speciilor: vânătoarea și pescuitul excesiv', icon: '🦬', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-disparitia-speciilor'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 34, c: '#16a34a' });

const PAZNICI = [ob('p1', '🔍', 'cercetăm', 150, 150, 90), ob('p2', '🦬', 'ocrotim', 312, 150, 100), ob('p3', '🌲', 'locul lor de viață', 474, 150, 90)];
const SPECIA = [
  ob('sp1', '🦬', 'zimbru', 112, 120, 80), ob('sp2', '🦬', 'zimbru', 232, 120, 80), sag('sps', 330, 120), ob('sp3', '🦬', 'puiul: tot zimbru', 470, 130, 56),
  et('sp4', 'specia: același fel de viețuitoare; se înmulțesc între ele', 312, 290, '#bbf7d0', 18),
];
const TREPTE = [
  et('tr1', 'PE CALE DE DISPARIȚIE: au rămas foarte puține', 312, 80, '#fde68a', 19),
  et('tr2', 'DISPĂRUTĂ DIN SĂLBĂTICIE: doar la grădini zoologice', 312, 180, '#fed7aa', 19),
  et('tr3', 'DISPĂRUTĂ: nu mai există nicăieri', 312, 280, '#fecaca', 19),
];
const LISTA = [ob('ls1', '📕', 'Lista Roșie', 200, 150, 120), et('ls2', 'speciile în pericol, urmărite de cercetători', 400, 310, '#fecaca', 18)];
const DODO = [ob('d1', '🏝️', 'insulă în Oceanul Indian', 130, 150, 100), { ...ob('d2', '🦤', 'nu zbura, nu se temea', 312, 150, 110), tai: true }, ob('d3', '🐀', 'animale aduse: mâncau ouăle', 500, 150, 80)];
const PORUMBEL = [
  { k: 'pc1', e: '🕊️🕊️🕊️🕊️🕊️ 🕊️🕊️🕊️🕊️🕊️', l: 'miliarde de porumbei călători', x: 312, y: 100, m: 36 },
  { ...ob('pc2', '🕊️', 'ultimul: 1914', 312, 250, 70), tai: true },
];
const VANATOARE = [
  et('va1', 'vânătoare cu permis: în anumite luni, un număr stabilit', 312, 80, '#bbf7d0', 18),
  et('va2', 'vânătoare excesivă: prea multă', 312, 180, '#fecaca', 18),
  et('va3', 'braconaj: fără voie, împotriva legii', 312, 280, '#fecaca', 18),
];
const STURIONI = [
  ob('su1', '🐟', 'morunul', 90, 140, 90), ob('su2', '🐟', 'nisetrul', 245, 140, 76), ob('su3', '🐟', 'păstruga', 395, 140, 66), ob('su4', '🐟', 'cega', 540, 140, 56),
  et('su5', 'strămoșii lor trăiau din vremea dinozaurilor', 312, 300, '#bfdbfe', 19),
];
const PLASA = [
  ob('pl1', '🕸️', 'plasă cu ochiuri mici', 150, 150, 100), ob('pl2', '🐟', 'pești tineri, fără pui încă', 400, 150, 60),
  et('pl3', 'se nasc tot mai puțini în fiecare an', 312, 310, '#fecaca', 19),
];
const BARAJ = [
  ob('b1', '🌊', 'Dunărea', 110, 150, 90), ob('b2', '🧱', 'barajul', 290, 150, 90), ob('b3', '🐟', 'drumul spre icre: închis', 470, 150, 80),
  et('b4', 'distrugerea habitatului', 312, 310, '#fecaca', 22),
];
const LAC = (creta) => ({ obiecte: [{ k: 'lac', e: '🐟🐟🐟🐟🐟 🐟🐟🐟🐟🐟', l: 'un lac închipuit: 100 de pești', x: 312, y: 70, m: 34 }], creta, cretaY: 250 });
const OPRIT = [
  ob('op1', '🌸', 'primăvara: cam 2 luni fără pescuit', 180, 150, 100), ob('op2', '🐟', 'peștele prea mic: înapoi în apă', 450, 150, 80),
];
const FARA_INTOARCERE = [
  ob('fi1', '🦬', 'readus: mai trăiau zimbri', 180, 150, 110), { ...ob('fi2', '🦤', 'nu mai poate reveni', 450, 150, 110), tai: true },
];
const LANT = [
  ob('ln1', '🌿', 'algele', 90, 150, 70), sag('lns1', 190, 150), ob('ln2', '🐟', 'peștișorii', 300, 150, 70), sag('lns2', 410, 150), ob('ln3', '🐟', 'sturionul', 530, 150, 100),
  et('ln4', 'fiecare specie este o verigă', 312, 300, '#fde68a', 20),
];
const DEPARTE = [ob('dp1', '🐐', 'capra neagră', 200, 150, 110), ob('dp2', '🔭', 'o privim de departe', 440, 150, 90)];
const ZIMBRU = [
  ob('z1', '🏛️', 'câteva zeci, la grădini zoologice', 120, 140, 90), sag('zs', 250, 140),
  { k: 'z2', e: '🦬🦬🦬🦬🦬', l: 'azi: mii de zimbri', x: 440, y: 140, m: 46 },
  et('z3', 'liberi în Munții Țarcu, la Vânători-Neamț și în alte locuri din Carpați', 312, 300, '#bbf7d0', 17),
];
const CASTOR = [ob('ca1', '🦫', 'castorul', 180, 150, 110), ob('ca2', '🏞️', 'râul Olt, din 1998', 440, 150, 100), et('ca3', 'construiește din nou baraje pe râurile noastre', 312, 310, '#bbf7d0', 18)];
const OCROTITE = [
  ob('oc1', '🐐', 'capra neagră: ocrotită prin lege', 140, 150, 90), ob('oc2', '🐟', 'pui de sturioni lăsați în Dunăre', 330, 150, 80), ob('oc3', '🦬', 'zimbrul: ocrotit', 510, 150, 90),
];
const NOI = [
  ob('n1', '🪺', 'nu luăm ouă din cuiburi', 112, 120, 70), ob('n2', '🚫', 'fără suveniruri din animale ocrotite', 312, 120, 70), ob('n3', '🪤', 'capcană în pădure: anunțăm un adult', 512, 120, 70),
  ob('n4', '📢', 'povestim și altora', 312, 290, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi suntem paznici ai naturii. Aflăm de ce unele specii au dispărut, de ce altele sunt în pericol și cum le-au salvat oamenii pe multe dintre ele.', s: { obiecte: PAZNICI } },
  { c: 'C', poza: 'gandeste', t: 'Dinozaurii au dispărut și ei, dar atunci nu existau oameni. Deci nu a fost vina nimănui, nu?' },
  { c: 'B', poza: 'arata', t: 'Așa este. Au fost dispariții fără oameni, ca a dinozaurilor. Dar în ultimele câteva sute de ani, multe specii au ajuns în pericol din cauza oamenilor. Vestea bună este că tot oamenii le pot salva.' },
  { c: 'B', poza: 'arata', t: 'O specie este un fel anume de viețuitoare: zimbrul, lupul, capra neagră. Animalele din aceeași specie se pot înmulți între ele, iar puii lor seamănă cu părinții.', s: { obiecte: SPECIA } },
  { c: 'B', q: { text: 'Care dintre acestea sunt din aceeași specie?', var: ['doi zimbri', 'un zimbru și un lup', 'o capră și un urs'], corect: 'doi zimbri', bine: 'Corect! Doi zimbri sunt din aceeași specie: pot avea împreună pui, tot zimbri.', rau: 'Zimbrul și lupul sunt feluri diferite de animale. Din aceeași specie sunt doi zimbri.' }, s: { obiecte: SPECIA } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O specie poate fi în trei situații grele. Pe cale de dispariție, când au rămas foarte puține animale. Dispărută din sălbăticie, când mai trăiește doar în grădini zoologice. Și dispărută, când nu mai există nicăieri.', s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Cercetătorii din toată lumea țin o listă a speciilor în pericol, numită Lista Roșie. Culoarea roșie ne avertizează: aceste specii au nevoie de ajutor.', s: { obiecte: LISTA } },
  { c: 'B', poza: 'arata', t: 'Pasărea dodo trăia pe o insulă din Oceanul Indian. Nu zbura și nu se temea de oameni. Marinarii au vânat-o, iar șobolanii și porcii aduși de ei i-au mâncat ouăle. La mai puțin de o sută de ani după ce oamenii s-au așezat pe insulă, dodo dispăruse.', s: { obiecte: DODO } },
  { c: 'B', poza: 'arata', t: 'Nici speciile foarte numeroase nu sunt la adăpost. În America de Nord trăiau miliarde de porumbei călători, în stoluri care întunecau cerul. Au fost vânați fără măsură. Ultimul a murit la o grădină zoologică, în anul o mie nouă sute paisprezece.', s: { obiecte: PORUMBEL } },
  { c: 'B', q: { text: 'Ce ne învață povestea porumbelului călător?', var: ['oricare specie poate dispărea', 'porumbeii nu zboară', 'vânătoarea nu contează'], corect: 'oricare specie poate dispărea', bine: 'Bravo! Chiar și miliarde de păsări pot dispărea, dacă sunt vânate mai mult decât se pot înmulți.', rau: 'Porumbeii călători erau miliarde și totuși au dispărut, vânați fără măsură. Și speciile numeroase pot dispărea.' }, s: { obiecte: PORUMBEL } },
  { c: 'B', poza: 'arata', t: 'Vânătoarea nu este interzisă peste tot: se face doar cu permis, în anumite luni și pentru un număr stabilit de animale. Problema apare când se vânează prea mult. Iar vânătoarea sau pescuitul fără voie, împotriva legii, se numește braconaj.', s: { obiecte: VANATOARE } },
  { c: 'B', poza: 'arata', t: 'Să vedem pescuitul excesiv. În Dunăre trăiesc sturionii: morunul, nisetrul, păstruga și cega. Strămoșii lor înotau încă din vremea dinozaurilor! Pentru carnea și icrele lor, numite caviar, au fost pescuiți atât de mult încât acum sunt pe cale de dispariție.', s: { obiecte: STURIONI } },
  { c: 'B', poza: 'arata', t: 'Sturionii trăiesc mulți ani, dar fac pui abia după mai bine de zece ani. Plasele cu ochiuri mici prind și peștii tineri, care n-au apucat să aibă pui. Așa, în fiecare an se nasc tot mai puțini.', s: { obiecte: PLASA } },
  { c: 'B', poza: 'arata', t: 'Pe lângă vânătoare și pescuit, speciile suferă când li se strică habitatul, adică locul de viață. Barajele de pe Dunăre au închis drumul sturionilor spre locurile unde își depuneau icrele. Tăierea pădurilor și secarea bălților lasă și alte animale fără casă.', s: { obiecte: BARAJ } },
  { c: 'B', q: { text: 'De ce sunt în pericol peștii care fac pui abia după mulți ani?', var: ['sunt prinși înainte de pui', 'cresc prea repede', 'nu au dușmani'], corect: 'sunt prinși înainte de pui', bine: 'Corect! Dacă sunt pescuiți tineri, nu mai apucă să aibă pui, iar specia se împuținează.', rau: 'Peștii care fac pui târziu sunt adesea prinși înainte să apuce să aibă pui. Așa, specia se împuținează.' }, s: { obiecte: cu(PLASA, 'pl2', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum faci tu un mic calcul. Într-un lac închipuit sunt o sută de pești. În fiecare an se nasc douăzeci de pești noi, iar pescarii prind cincizeci. Câți pești rămân după un an?', s: LAC(['100 + 20 − 50 = ?']) },
  { c: 'C', poza: 'gandeste', t: 'O sută plus douăzeci fac o sută douăzeci. Minus cincizeci, rămân șaptezeci de pești.', s: LAC(['100 + 20 − 50 = 70']) },
  { c: 'B', poza: 'arata', t: 'Corect! Iar în al doilea an: șaptezeci, plus douăzeci, minus cincizeci, rămân patruzeci. Lacul se golește an de an. Asta înseamnă pescuit excesiv: se prind mai mulți pești decât se nasc.', s: LAC(['100 + 20 − 50 = 70', '70 + 20 − 50 = 40']) },
  { c: 'B', q: { text: 'Câți pești pot prinde pescarii pe an, ca lacul să nu se golească?', var: ['cel mult douăzeci', 'cincizeci', 'o sută'], corect: 'cel mult douăzeci', bine: 'Bravo! Dacă se prind cel mult câți pești se nasc, în lac rămân mereu cel puțin o sută.', rau: 'Se nasc douăzeci de pești pe an. Dacă se prind mai mulți, lacul se golește. Deci cel mult douăzeci.' } },
  { c: 'B', poza: 'arata', t: 'De aceea există reguli. Primăvara, cam două luni, pescuitul este oprit, ca peștii să-și poată depune icrele. Perioada aceasta se numește prohibiție. Iar peștii prinși prea mici se pun înapoi în apă.', s: { obiecte: OPRIT, creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: o specie dispărută nu mai poate fi adusă înapoi. Zimbrul a putut fi readus în Carpați doar pentru că mai trăiau zimbri în alte locuri. Pentru dodo nu mai este nicio șansă. De aceea e important să ajutăm la timp.', s: { obiecte: FARA_INTOARCERE } },
  { c: 'B', q: { text: 'De ce a putut fi readus zimbrul în Carpați?', var: ['mai trăiau zimbri altundeva', 'a fost refăcut din fosile', 's-a întors singur'], corect: 'mai trăiau zimbri altundeva', bine: 'Corect! Câteva zeci de zimbri trăiau încă la grădini zoologice. Din ei s-au născut zimbrii de azi.', rau: 'O specie dispărută de tot nu mai revine. Zimbrul a fost salvat pentru că mai trăiau câteva zeci, la grădini zoologice.' }, s: { obiecte: cu(FARA_INTOARCERE, 'fi1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu contează doar animalele mari și frumoase. Fiecare specie este o verigă într-un lanț trofic. Dacă dispare una, se schimbă viața celor care o mănâncă și a celor pe care ea îi mănâncă.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un animal ocrotit nu este un animal de companie. Nu îl hrănim, nu îl atingem și nu îl luăm acasă. Îl ocrotim lăsându-l liber, în locul lui de viață, și privindu-l de departe.', s: { obiecte: DEPARTE } },
  { c: 'B', q: { text: 'Într-o drumeție, vezi o capră neagră pe stânci. Ce faci?', var: ['o privesc de departe', 'îi dau mâncare', 'încerc s-o mângâi'], corect: 'o privesc de departe', bine: 'Bravo! Așa nu o sperii și o lași să trăiască liberă, cum are nevoie.', rau: 'Animalele sălbatice nu trebuie hrănite sau atinse. O privești de departe și o lași în pace.' }, s: { obiecte: DEPARTE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, poveștile cu final fericit. Acum mai bine de o sută cincizeci de ani, zimbrii au dispărut din pădurile țării noastre. Mai târziu, au dispărut din sălbăticie în toată Europa: mai rămăseseră doar câteva zeci, la grădini zoologice.', s: { obiecte: ZIMBRU.slice(0, 1) } },
  { c: 'B', poza: 'bucuros', t: 'Cercetătorii i-au îngrijit și i-au înmulțit cu răbdare, zeci de ani. Azi există din nou mii de zimbri. Mulți au fost aduși în România și trăiesc liberi, de exemplu în Munții Țarcu și în Parcul Natural Vânători-Neamț.', s: { obiecte: ZIMBRU } },
  { c: 'B', poza: 'arata', t: 'Și castorul dispăruse de pe râurile noastre, vânat pentru blana lui. În anul o mie nouă sute nouăzeci și opt, cercetătorii au adus castori din alte țări și i-au lăsat liberi pe râul Olt. Azi, castorii construiesc din nou baraje pe multe râuri din România.', s: { obiecte: CASTOR } },
  { c: 'B', poza: 'arata', t: 'Capra neagră este ocrotită prin lege și poate fi văzută pe stâncile munților Retezat, Bucegi sau Făgăraș. Pescuitul sturionilor sălbatici este interzis de mai mulți ani, iar în Dunăre sunt lăsați liberi pui de sturioni crescuți de oameni.', s: { obiecte: OCROTITE } },
  { c: 'B', q: { text: 'Ce animal a fost adus înapoi pe râul Olt?', var: ['castorul', 'pasărea dodo', 'mamutul'], corect: 'castorul', bine: 'Corect! Castorii aduși în anul o mie nouă sute nouăzeci și opt s-au înmulțit și s-au răspândit pe multe râuri.', rau: 'Pe râul Olt au fost lăsați liberi castori. Dodo și mamutul au dispărut pentru totdeauna.' }, s: { obiecte: cu(CASTOR, 'ca1', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și noi, copiii, ce putem face pentru speciile în pericol?' },
  { c: 'B', poza: 'arata', t: 'Destul de multe! Nu prindem animale sălbatice și nu luăm ouă din cuiburi. Nu cumpărăm suveniruri făcute din animale ocrotite. Dacă vedem o capcană în pădure, nu o atingem și anunțăm un adult. Și povestim altora ce am aflat.', s: { obiecte: NOI } },
  { c: 'B', q: { text: 'În vacanță, cineva vinde suveniruri din carapace de broască țestoasă. Ce faci?', var: ['nu cumpăr', 'cumpăr unul mic', 'cumpăr două'], corect: 'nu cumpăr', bine: 'Bravo! Dacă nimeni nu cumpără, nimeni nu mai are motiv să vâneze broaștele țestoase.', rau: 'Fiecare suvenir cumpărat înseamnă un animal vânat. Nu cumpărăm lucruri făcute din animale ocrotite.' }, s: { obiecte: cu(NOI, 'n2', { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă dispariția unei specii și cum o putem opri la timp.', s: { obiecte: [], card: { titlu: '⭐ Speciile în pericol', randuri: ['Pe cale de dispariție: au rămas foarte puține.', 'Dispărută: nu mai există nicăieri și nu revine.', 'Cauze: vânătoare și pescuit excesiv, braconaj, habitat distrus.', 'Reguli: permis, prohibiție, specii ocrotite prin lege.', 'Reușite: zimbrul și castorul, aduși înapoi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Speciile ajung în pericol prin vânătoare excesivă, pescuit excesiv, braconaj și distrugerea habitatului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește un fel anume de viețuitoare?', null, 'specie', ['habitat', 'rezervație'], 'Toți zimbrii formează o specie, toți lupii alta.'),
    b('Ce înseamnă că o specie este dispărută?', null, 'nu mai există deloc', ['au rămas puține', 'trăiește la zoo'], 'Dispărută înseamnă că nu mai trăiește niciun animal din ea, nicăieri.'),
    b('Ce animal trăiește din nou liber în Carpați?', null, 'zimbrul', ['pasărea dodo', 'mamutul'], 'Zimbrii au fost înmulțiți la grădini zoologice și aduși înapoi în Carpați.'),
    // mediu
    e('Cum se numește vânătoarea făcută fără voie, împotriva legii?', null, 'braconaj', ['prohibiție', 'migrație'], 'Braconajul este vânătoarea sau pescuitul împotriva legii.'),
    e('Ce sunt morunul, nisetrul și păstruga?', null, 'sturioni', ['păsări de baltă', 'broaște'], 'Sunt pești din Dunăre, numiți sturioni. Azi sunt pe cale de dispariție.'),
    e('De ce se oprește pescuitul primăvara, cam două luni?', null, 'peștii își depun icrele', ['apa e prea rece', 'peștii dorm'], 'În perioada de prohibiție, peștii își depun icrele în liniște, ca să se nască pui.'),
    // de gândire
    e('Într-un lac se nasc 30 de pești pe an. Câți pot fi prinși, cel mult, ca lacul să nu se golească?', 'Într-un lac se nasc treizeci de pești pe an. Câți pot fi prinși, cel mult, ca lacul să nu se golească?', 30, [60, 90], 'Dacă se prind cel mult câți pești se nasc, numărul lor nu scade.'),
    e('Un râu este secat și peștii rămân fără apă. Ce cauză de dispariție este?', null, 'distrugerea habitatului', ['pescuitul excesiv', 'braconajul'], 'Râul este locul de viață al peștilor, adică habitatul lor.'),
  ];
}
