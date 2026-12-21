// Științe ale naturii, clasa a IV-a (varianta Integrală): Influența omului asupra mediului — dispariția speciilor (vânătoare,
// pescuit excesiv) — toată lecția de la școală, spusă concis. Ce știm deja: habitatul, lanțul trofic, speciile dispărute
// fără oameni (dinozaurii). Specia; pe cale de dispariție, dispărută din sălbăticie, dispărută; Lista Roșie; dodo.
// Vânătoarea: cu permis, excesivă, braconajul; porumbelul călător; bourul (stema Moldovei); zimbrul dispărut din România.
// Pescuitul excesiv: sturionii din Dunăre, plasele cu ochiuri mici, lacul închipuit. Alte cauze: distrugerea habitatului
// (baraje, defrișări, bălți secate), poluarea, animalele aduse. Cum ocrotim speciile: legi, prohibiția, specii ocrotite
// (capra neagră, floarea de colț – monument al naturii), arii protejate (Retezat, Delta Dunării), readucerea zimbrului și
// a castorului, puii de sturioni. Capcane (dispărută nu revine, bourul nu e zimbrul, animalul ocrotit nu e de companie).
// Aplicăm: ce putem face noi. Varianta De bază: cl4-disparitia-speciilor. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-disparitia-speciilor-integral', baza: 'cl4-disparitia-speciilor', titlu: 'Dispariția speciilor: vânătoarea și pescuitul excesiv', icon: '🦬', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-disparitia-speciilor'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Specia și pericolul dispariției', 'Vânătoarea excesivă', 'Pescuitul excesiv', 'Alte cauze', 'Cum ocrotim speciile', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 34, c: '#16a34a' });

// ---------- tabla ----------
const PAZNICI = [ob('p1', '🔍', 'cercetăm', 150, 150, 90), ob('p2', '🦬', 'ocrotim', 312, 150, 100), ob('p3', '🌲', 'locul lor de viață', 474, 150, 90)];
const HABITAT = [
  ob('h1', '🌲', 'pădurea', 112, 110, 70), ob('h2', '🌊', 'râul', 312, 110, 70), ob('h3', '⛰️', 'stâncile', 512, 110, 70),
  et('h4', 'habitat: locul în care trăiește o viețuitoare', 312, 240, '#bbf7d0', 19),
];
const LANT = [
  ob('ln1', '🌿', 'iarba', 90, 140, 70), sag('lns1', 190, 140), ob('ln2', '🐁', 'șoarecele', 300, 140, 70), sag('lns2', 410, 140), ob('ln3', '🦉', 'bufnița', 530, 140, 80),
  et('ln4', 'lanțul trofic: cine pe cine mănâncă', 312, 300, '#fde68a', 20),
];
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
const VANATOARE = [
  et('va1', 'vânătoare cu permis: în anumite luni, un număr stabilit', 312, 80, '#bbf7d0', 18),
  et('va2', 'vânătoare excesivă: mai mult decât se pot înmulți', 312, 180, '#fecaca', 18),
  et('va3', 'braconaj: fără voie, împotriva legii', 312, 280, '#fecaca', 18),
];
const PORUMBEL = [
  { k: 'pc1', e: '🕊️🕊️🕊️🕊️🕊️ 🕊️🕊️🕊️🕊️🕊️', l: 'miliarde de porumbei călători', x: 312, y: 100, m: 36 },
  { ...ob('pc2', '🕊️', 'ultimul: 1914', 312, 250, 70), tai: true },
];
const BOUR = [{ ...ob('bo1', '🐂', 'bourul: dispărut în 1627', 170, 140, 110), tai: true }, ob('bo2', '🛡️', 'capul de bour: stema Moldovei', 454, 140, 100), et('bo3', 'vânat până la ultimul', 312, 310, '#fecaca', 21)];
const ZIMBRU_DISPARUT = [{ ...ob('zd1', '🦬', 'zimbrul în pădurile noastre', 312, 140, 120), tai: true }, et('zd2', 'dispărut de la noi acum peste 150 de ani', 312, 300, '#fecaca', 19)];
const STURIONI = [
  ob('su1', '🐟', 'morunul', 90, 140, 90), ob('su2', '🐟', 'nisetrul', 245, 140, 76), ob('su3', '🐟', 'păstruga', 395, 140, 66), ob('su4', '🐟', 'cega', 540, 140, 56),
  et('su5', 'pescuiți pentru carne și icre (caviar)', 312, 290, '#bfdbfe', 19), et('su6', 'azi: pe cale de dispariție', 312, 345, '#fecaca', 19),
];
const PLASA = [ob('pl1', '🕸️', 'plasă cu ochiuri mici', 150, 150, 100), ob('pl2', '🐟', 'pești tineri, fără pui încă', 400, 150, 60), et('pl3', 'se nasc tot mai puțini în fiecare an', 312, 310, '#fecaca', 19)];
const LAC = (creta) => ({ obiecte: [{ k: 'lac', e: '🐟🐟🐟🐟🐟 🐟🐟🐟🐟🐟', l: 'un lac închipuit: 100 de pești', x: 312, y: 70, m: 34 }], creta, cretaY: 250 });
const HABITAT_DISTRUS = [
  ob('hd1', '🧱', 'barajele', 112, 130, 80), ob('hd2', '🪓', 'tăierea pădurilor', 312, 130, 80), ob('hd3', '🏜️', 'bălți secate', 512, 130, 80),
  et('hd4', 'distrugerea habitatului: animalele rămân fără casă', 312, 290, '#fecaca', 18),
];
const POLUARE = [ob('po1', '🛢️', 'petrol în apă', 112, 140, 80), ob('po2', '🛍️', 'pungi în mare', 312, 140, 80), ob('po3', '🐢', 'broasca țestoasă le înghite', 512, 140, 80), et('po4', 'poluarea îmbolnăvește viețuitoarele', 312, 300, '#fecaca', 20)];
const LEGI = [
  et('le1', 'PROHIBIȚIE: primăvara, cam 2 luni fără pescuit', 312, 70, '#bbf7d0', 18),
  et('le2', 'peștele prea mic: înapoi în apă', 312, 150, '#f8fafc', 19),
  ob('le3', '🐐', 'capra neagră: ocrotită', 180, 260, 80), ob('le4', '🤍', 'floarea de colț: ocrotită', 444, 260, 80),
];
const ARII = [
  ob('ar1', '🏞️', 'parcul național', 112, 130, 84), ob('ar2', '🌿', 'rezervația naturală', 312, 130, 84), ob('ar3', '🦩', 'Delta Dunării', 512, 130, 84),
  et('ar4', 'Retezat: primul parc național al României', 312, 270, '#bbf7d0', 18), et('ar5', 'Delta Dunării: rezervație a biosferei', 312, 330, '#bfdbfe', 18),
];
const ZIMBRU = [
  ob('z1', '🏛️', 'câteva zeci, la grădini zoologice', 120, 140, 90), sag('zs', 250, 140),
  { k: 'z2', e: '🦬🦬🦬🦬🦬', l: 'azi: mii de zimbri', x: 440, y: 140, m: 46 },
  et('z3', 'liberi în Munții Țarcu, la Vânători-Neamț și în alte locuri', 312, 300, '#bbf7d0', 17),
];
const CASTOR = [ob('ca1', '🦫', 'castorul', 180, 150, 110), ob('ca2', '🏞️', 'râul Olt, din 1998', 440, 150, 100), et('ca3', 'construiește din nou baraje pe râurile noastre', 312, 310, '#bbf7d0', 18)];
const FARA_INTOARCERE = [ob('fi1', '🦬', 'readus: mai trăiau zimbri', 180, 150, 110), { ...ob('fi2', '🦤', 'nu mai poate reveni', 450, 150, 110), tai: true }];
const BOUR_ZIMBRU = [{ ...ob('bz1', '🐂', 'bourul: dispărut', 170, 150, 110), tai: true }, ob('bz2', '🦬', 'zimbrul: trăiește', 454, 150, 110), et('bz3', 'două specii diferite!', 312, 310, '#fde68a', 22)];
const DEPARTE = [ob('dp1', '🐐', 'capra neagră', 200, 150, 110), ob('dp2', '🔭', 'o privim de departe', 440, 150, 90)];
const NOI = [
  ob('n1', '🪺', 'nu luăm ouă din cuiburi', 112, 120, 70), ob('n2', '🚫', 'fără suveniruri din animale ocrotite', 312, 120, 70), ob('n3', '🪤', 'capcană în pădure: anunțăm un adult', 512, 120, 70),
  ob('n4', '🌼', 'nu rupem florile ocrotite', 200, 280, 70), ob('n5', '📢', 'povestim și altora', 424, 280, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre dispariția speciilor: ce este o specie, de ce dispar unele, cum le pun în pericol vânătoarea și pescuitul excesiv și cum le putem ocroti.', s: { obiecte: PAZNICI } },
  { c: 'C', poza: 'gandeste', t: 'Dinozaurii au dispărut și ei, dar atunci nu existau oameni. Deci nu a fost vina nimănui, nu?' },
  { c: 'B', poza: 'arata', t: 'Așa este. Au fost dispariții fără oameni, ca a dinozaurilor. Dar în ultimele câteva sute de ani, multe specii au ajuns în pericol din cauza oamenilor. Vestea bună este că tot oamenii le pot salva.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știm că fiecare viețuitoare are un loc de viață potrivit: pădurea, râul, stâncile. Acest loc se numește habitat. Acolo își găsește hrană, adăpost și loc pentru pui.', s: { obiecte: HABITAT } },
  { c: 'B', poza: 'arata', t: 'Mai știm că viețuitoarele sunt legate prin hrană. Iarba e mâncată de șoarece, iar șoarecele de bufniță. Acesta este un lanț trofic. Dacă dispare o verigă, suferă tot lanțul.', s: { obiecte: LANT } },
  { c: 'B', q: { text: 'Ce se întâmplă cu bufnițele dacă dispar aproape toți șoarecii?', var: ['rămân fără hrană', 'se înmulțesc mai mult', 'nu se schimbă nimic'], corect: 'rămân fără hrană', bine: 'Corect! Șoarecii sunt hrana bufnițelor. Fără ei, bufnițele se împuținează.', rau: 'Bufnița mănâncă șoareci. Dacă dispare această verigă, bufnițele rămân fără hrană.' }, s: { obiecte: cu(LANT, 'ln3', { lumina: true }) } },

  // Specia și pericolul dispariției
  { cap: 2, c: 'B', poza: 'arata', t: 'O specie este un fel anume de viețuitoare: zimbrul, lupul, capra neagră. Animalele din aceeași specie se pot înmulți între ele, iar puii lor seamănă cu părinții.', s: { obiecte: SPECIA } },
  { c: 'B', q: { text: 'Care dintre acestea sunt din aceeași specie?', var: ['doi zimbri', 'un zimbru și un lup', 'o capră și un urs'], corect: 'doi zimbri', bine: 'Corect! Doi zimbri pot avea împreună pui, tot zimbri.', rau: 'Zimbrul și lupul sunt feluri diferite de animale. Din aceeași specie sunt doi zimbri.' }, s: { obiecte: SPECIA } },
  { c: 'B', poza: 'arata', t: 'O specie poate fi în trei situații grele. Pe cale de dispariție, când au rămas foarte puține animale. Dispărută din sălbăticie, când mai trăiește doar în grădini zoologice. Și dispărută, când nu mai există nicăieri.', s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Cercetătorii din toată lumea țin o listă a speciilor în pericol, numită Lista Roșie. Culoarea roșie ne avertizează: aceste specii au nevoie de ajutor.', s: { obiecte: LISTA } },
  { c: 'B', poza: 'arata', t: 'Pasărea dodo trăia pe o insulă din Oceanul Indian. Nu zbura și nu se temea de oameni. Marinarii au vânat-o, iar șobolanii și porcii aduși de ei i-au mâncat ouăle. În mai puțin de o sută de ani, dodo a dispărut pentru totdeauna.', s: { obiecte: DODO } },
  { c: 'B', q: { text: 'O specie mai trăiește doar la grădini zoologice. Cum spunem?', var: ['dispărută din sălbăticie', 'dispărută de tot', 'în afara oricărui pericol'], corect: 'dispărută din sălbăticie', bine: 'Bravo! Mai există, dar nu mai trăiește liberă în natură.', rau: 'Dispărută de tot înseamnă că nu mai există nicăieri. Dacă mai trăiește doar la zoo, e dispărută din sălbăticie.' }, s: { obiecte: cu(TREPTE, 'tr2', { lumina: true }) } },

  // Vânătoarea excesivă
  { cap: 3, c: 'B', poza: 'arata', t: 'Vânătoarea nu este interzisă peste tot: se face doar cu permis, în anumite luni și pentru un număr stabilit de animale. Problema apare când se vânează mai mult decât se pot înmulți animalele: aceasta este vânătoarea excesivă. Iar vânătoarea fără voie, împotriva legii, se numește braconaj.', s: { obiecte: VANATOARE } },
  { c: 'B', poza: 'arata', t: 'În America de Nord trăiau miliarde de porumbei călători, în stoluri care întunecau cerul. Au fost vânați fără măsură. Ultimul a murit la o grădină zoologică, în anul o mie nouă sute paisprezece.', s: { obiecte: PORUMBEL } },
  { c: 'B', q: { text: 'Ce ne învață povestea porumbelului călător?', var: ['și o specie numeroasă poate dispărea', 'porumbeii nu zboară', 'vânătoarea nu contează'], corect: 'și o specie numeroasă poate dispărea', bine: 'Bravo! Chiar și miliarde de păsări pot dispărea, dacă sunt vânate mai mult decât se pot înmulți.', rau: 'Porumbeii călători erau miliarde și totuși au dispărut, vânați fără măsură.' }, s: { obiecte: PORUMBEL } },
  { c: 'B', poza: 'arata', t: 'Bourul era un taur sălbatic uriaș, care trăia și în pădurile noastre. Capul de bour apare pe stema Moldovei. A fost vânat până la ultimul: ultimul bour a murit în Polonia, în anul o mie șase sute douăzeci și șapte.', s: { obiecte: BOUR } },
  { c: 'B', poza: 'arata', t: 'Și zimbrul a fost vânat atât de mult, încât a dispărut din pădurile țării noastre acum mai bine de o sută cincizeci de ani. Vom vedea mai târziu cum a fost salvat.', s: { obiecte: ZIMBRU_DISPARUT } },
  { c: 'B', q: { text: 'Cum se numește vânătoarea făcută fără permis, împotriva legii?', var: ['braconaj', 'prohibiție', 'migrație'], corect: 'braconaj', bine: 'Corect! Braconajul este vânătoarea sau pescuitul fără voie și se pedepsește prin lege.', rau: 'Prohibiția e perioada în care e interzis pescuitul, migrația e călătoria păsărilor. Vânătoarea ilegală e braconaj.' }, s: { obiecte: cu(VANATOARE, 'va3', { lumina: true }) } },

  // Pescuitul excesiv
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum pescuitul excesiv. În Dunăre trăiesc sturionii: morunul, nisetrul, păstruga și cega. Pentru carnea și icrele lor, numite caviar, au fost pescuiți atât de mult încât acum sunt pe cale de dispariție.', s: { obiecte: STURIONI } },
  { c: 'B', poza: 'arata', t: 'Sturionii trăiesc mulți ani, dar fac pui abia după mai bine de zece ani. Plasele cu ochiuri mici prind și peștii tineri, care n-au apucat să aibă pui. Așa, în fiecare an se nasc tot mai puțini.', s: { obiecte: PLASA } },
  { c: 'B', poza: 'arata', t: 'Un mic calcul. Într-un lac închipuit sunt o sută de pești. În fiecare an se nasc douăzeci de pești noi, iar pescarii prind cincizeci. Câți pești rămân după un an?', s: LAC(['100 + 20 − 50 = ?']) },
  { c: 'C', poza: 'gandeste', t: 'O sută plus douăzeci fac o sută douăzeci. Minus cincizeci, rămân șaptezeci. Iar în al doilea an rămân doar patruzeci!', s: LAC(['100 + 20 − 50 = 70', '70 + 20 − 50 = 40']) },
  { c: 'B', q: { text: 'Câți pești pot prinde pescarii pe an, ca lacul să nu se golească?', var: ['cel mult douăzeci', 'cincizeci', 'o sută'], corect: 'cel mult douăzeci', bine: 'Bravo! Dacă se prind cel mult câți pești se nasc, în lac rămân mereu cel puțin o sută.', rau: 'Se nasc douăzeci de pești pe an. Dacă se prind mai mulți, lacul se golește. Deci cel mult douăzeci.' } },

  // Alte cauze
  { cap: 5, c: 'B', poza: 'arata', t: 'Speciile suferă și când li se distruge habitatul. Barajele de pe Dunăre au închis drumul sturionilor spre locurile unde își depuneau icrele. Tăierea pădurilor și secarea bălților lasă alte animale fără casă și fără hrană.', s: { obiecte: HABITAT_DISTRUS, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Poluarea le îmbolnăvește. Petrolul vărsat în apă lipește penele păsărilor, iar broaștele țestoase înghit pungi de plastic, crezând că sunt meduze. Iar animalele aduse de oameni în locuri noi, ca șobolanii de pe insula lui dodo, pot distruge speciile de acolo.', s: { obiecte: POLUARE } },
  { c: 'B', q: { text: 'Un râu este secat, iar peștii rămân fără apă. Ce cauză de dispariție este?', var: ['distrugerea habitatului', 'pescuitul excesiv', 'braconajul'], corect: 'distrugerea habitatului', bine: 'Corect! Râul este locul de viață al peștilor, adică habitatul lor.', rau: 'Nimeni nu a pescuit aici. Peștii și-au pierdut locul de viață: este distrugerea habitatului.' }, s: { obiecte: cu(HABITAT_DISTRUS, 'hd3', { lumina: true }) } },

  { c: 'B', q: { text: 'Ce a dus la dispariția păsării dodo?', var: ['vânătoarea și animalele aduse de oameni', 'o iarnă prea grea', 'dinozaurii'], corect: 'vânătoarea și animalele aduse de oameni', bine: 'Bravo! Vânătoarea și animalele aduse de oameni au făcut-o să dispară.', rau: 'Marinarii au vânat-o, iar șobolanii și porcii aduși de ei i-au mâncat ouăle.' }, s: { obiecte: DODO } },

  // Cum ocrotim speciile
  { cap: 6, c: 'B', poza: 'arata', t: 'Oamenii au făcut legi care ocrotesc speciile. Primăvara, cam două luni, pescuitul este oprit, ca peștii să-și depună icrele: aceasta este perioada de prohibiție. Peștii prinși prea mici se pun înapoi în apă. Capra neagră este ocrotită prin lege, iar floarea de colț a fost declarată monument al naturii: nu are voie nimeni s-o rupă.', s: { obiecte: LEGI } },
  { c: 'B', poza: 'arata', t: 'Alte locuri sunt ocrotite cu totul: parcurile naționale și rezervațiile naturale. Acolo animalele și plantele trăiesc în liniște. Parcul Național Retezat a fost primul parc național al României, iar Delta Dunării este o rezervație a biosferei, ocrotită pentru păsările și peștii ei.', s: { obiecte: ARII } },
  { c: 'B', q: { text: 'Ce este perioada de prohibiție?', var: ['timpul în care pescuitul e oprit', 'timpul în care vânătoarea e liberă', 'o sărbătoare a pescarilor'], corect: 'timpul în care pescuitul e oprit', bine: 'Bravo! Primăvara, peștii își depun icrele în liniște, ca să se nască pui.', rau: 'Prohibiția este perioada, primăvara, în care pescuitul e oprit, ca peștii să-și depună icrele.' }, s: { obiecte: cu(LEGI, 'le1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și zimbrul a fost salvat. După ce dispăruse din sălbăticie în toată Europa, mai rămăseseră doar câteva zeci, la grădini zoologice. Cercetătorii i-au îngrijit și i-au înmulțit cu răbdare. Azi există din nou mii de zimbri, iar în România trăiesc liberi, de exemplu în Munții Țarcu și în Parcul Natural Vânători-Neamț.', s: { obiecte: ZIMBRU } },
  { c: 'C', poza: 'gandeste', t: 'Atunci zimbrul a scăpat de pericol?' },
  { c: 'B', poza: 'arata', t: 'Nu de tot. Câteva mii de zimbri sunt încă puțini pentru o specie întreagă, așa că rămân ocrotiți prin lege, iar cercetătorii urmăresc cu grijă fiecare turmă.' },
  { c: 'B', poza: 'arata', t: 'Castorul dispăruse și el de pe râurile noastre, vânat pentru blana lui. În anul o mie nouă sute nouăzeci și opt, cercetătorii au adus castori din alte țări și i-au lăsat liberi pe râul Olt. Iar în Dunăre sunt lăsați liberi pui de sturioni crescuți de oameni.', s: { obiecte: CASTOR } },
  { c: 'B', q: { text: 'Ce animal a fost adus înapoi pe râul Olt?', var: ['castorul', 'pasărea dodo', 'bourul'], corect: 'castorul', bine: 'Corect! Castorii s-au înmulțit și s-au răspândit pe multe râuri.', rau: 'Pe râul Olt au fost lăsați liberi castori. Dodo și bourul au dispărut pentru totdeauna.' }, s: { obiecte: cu(CASTOR, 'ca1', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: o specie dispărută nu mai poate fi adusă înapoi. Zimbrul a putut fi readus doar pentru că mai trăiau zimbri în alte locuri. Pentru dodo nu mai e nicio șansă. De aceea e important să ajutăm la timp.', s: { obiecte: FARA_INTOARCERE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: bourul și zimbrul nu sunt același animal! Bourul, cel de pe stema Moldovei, a dispărut de tot. Zimbrul este o altă specie, care trăiește și azi în Carpați.', s: { obiecte: BOUR_ZIMBRU } },
  { c: 'B', q: { text: 'Care animal trăiește și azi în Carpați?', var: ['zimbrul', 'bourul', 'pasărea dodo'], corect: 'zimbrul', bine: 'Bravo! Zimbrul a fost salvat. Bourul a dispărut de tot.', rau: 'Bourul și dodo au dispărut pentru totdeauna. Zimbrul a fost readus și trăiește liber în Carpați.' }, s: { obiecte: BOUR_ZIMBRU } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un animal ocrotit nu este un animal de companie. Nu îl hrănim, nu îl atingem și nu îl luăm acasă. Îl ocrotim lăsându-l liber, în locul lui de viață, și privindu-l de departe.', s: { obiecte: DEPARTE } },
  { c: 'B', q: { text: 'Într-o drumeție, vezi o capră neagră pe stânci. Ce faci?', var: ['o privesc de departe', 'îi dau mâncare', 'încerc s-o mângâi'], corect: 'o privesc de departe', bine: 'Bravo! Așa nu o sperii și o lași să trăiască liberă.', rau: 'Animalele sălbatice nu trebuie hrănite sau atinse. O privești de departe și o lași în pace.' }, s: { obiecte: DEPARTE } },

  // Aplicăm
  { cap: 8, c: 'C', poza: 'gandeste', t: 'Și noi, copiii, ce putem face pentru speciile în pericol?' },
  { c: 'B', poza: 'arata', t: 'Destul de multe! Nu luăm ouă din cuiburi și nu rupem florile ocrotite. Nu cumpărăm suveniruri făcute din animale ocrotite. Dacă vedem o capcană în pădure, nu o atingem și anunțăm un adult. Și povestim altora ce am aflat.', s: { obiecte: NOI } },
  { c: 'B', q: { text: 'În vacanță, cineva vinde suveniruri din carapace de broască țestoasă. Ce faci?', var: ['nu cumpăr', 'cumpăr unul mic', 'cumpăr două'], corect: 'nu cumpăr', bine: 'Bravo! Dacă nimeni nu cumpără, nimeni nu mai are motiv să vâneze broaștele țestoase.', rau: 'Fiecare suvenir cumpărat înseamnă un animal vânat. Nu cumpărăm lucruri făcute din animale ocrotite.' }, s: { obiecte: cu(NOI, 'n2', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe munte vezi o floare de colț. Ce faci?', var: ['o fotografiez și o las acolo', 'o rup pentru mama', 'o scot cu rădăcină'], corect: 'o fotografiez și o las acolo', bine: 'Corect! Floarea de colț este ocrotită de lege. Luăm acasă doar fotografia.', rau: 'Floarea de colț este monument al naturii: nu are voie nimeni s-o rupă. O fotografiezi și o lași acolo.' }, s: { obiecte: cu(NOI, 'n4', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Specia: un fel anume de viețuitoare; se înmulțesc între ele.', 'Pe cale de dispariție: au rămas foarte puține. Dispărută: nu mai există.', 'Cauze: vânătoarea și pescuitul excesiv, braconajul, habitatul distrus, poluarea.', 'Dispărute: dodo, porumbelul călător, bourul.', 'Ocrotim prin legi, prohibiție, parcuri naționale și rezervații.', 'Zimbrul și castorul au fost aduși înapoi.', 'O specie dispărută nu mai revine niciodată.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['specie: un fel anume de viețuitoare', 'habitat: locul de viață al unei viețuitoare', 'braconaj: vânătoare sau pescuit împotriva legii', 'prohibiție: perioada în care pescuitul e oprit', 'rezervație: loc în care natura e ocrotită'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Specia este un fel anume de viețuitoare; animalele din aceeași specie se înmulțesc între ele.',
    'O specie poate fi pe cale de dispariție (au rămas foarte puține), dispărută din sălbăticie (doar la grădini zoologice) sau dispărută (nu mai există).',
    'Vânătoarea excesivă și pescuitul excesiv iau din natură mai multe animale decât se pot naște. Braconajul este vânătoarea împotriva legii.',
    'Au dispărut din cauza omului: pasărea dodo, porumbelul călător, bourul (de pe stema Moldovei). Sturionii din Dunăre sunt pe cale de dispariție.',
    'Alte cauze: distrugerea habitatului (baraje, tăierea pădurilor, bălți secate), poluarea, animalele aduse în locuri noi.',
    'Ocrotim speciile prin legi, prohibiție, specii ocrotite (capra neagră, floarea de colț), parcuri naționale (Retezat) și rezervații (Delta Dunării).',
    'Zimbrul și castorul au fost aduși înapoi în România. O specie dispărută de tot nu mai poate reveni.',
  ],
  cuvinte: [
    { cuvant: 'specie', sens: 'un fel anume de viețuitoare' },
    { cuvant: 'habitat', sens: 'locul de viață al unei viețuitoare' },
    { cuvant: 'braconaj', sens: 'vânătoare sau pescuit fără voie, împotriva legii' },
    { cuvant: 'prohibiție', sens: 'perioada în care pescuitul este oprit' },
    { cuvant: 'rezervație naturală', sens: 'loc în care plantele și animalele sunt ocrotite' },
    { cuvant: 'excesiv', sens: 'prea mult, peste măsură' },
  ],
  intrebari: [
    { q: 'Ce înseamnă că o specie este pe cale de dispariție?', r: 'Că au rămas foarte puține viețuitoare din ea.' },
    { q: 'Numește două cauze ale dispariției speciilor.', r: 'De exemplu: vânătoarea excesivă și pescuitul excesiv (sau braconajul, distrugerea habitatului, poluarea).' },
    { q: 'Ce animal a fost readus în Carpați?', r: 'Zimbrul.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Speciile ajung în pericol prin vânătoare excesivă, pescuit excesiv, braconaj și distrugerea habitatului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numește un fel anume de viețuitoare?', null, 'specie', ['habitat', 'rezervație'], 'Toți zimbrii formează o specie, toți lupii alta.'),
    e('Ce înseamnă că o specie este dispărută?', null, 'nu mai există deloc', ['au rămas puține', 'trăiește la zoo'], 'Dispărută înseamnă că nu mai trăiește niciun animal din ea, nicăieri.'),
    e('Ce animal trăiește din nou liber în Carpați?', null, 'zimbrul', ['pasărea dodo', 'bourul'], 'Zimbrii au fost înmulțiți la grădini zoologice și aduși înapoi în Carpați.'),
    e('Cum se numește locul de viață al unei viețuitoare?', null, 'habitat', ['specie', 'lanț trofic'], 'Pădurea, râul sau stâncile pot fi habitatul unei viețuitoare.'),
    // mediu
    e('Cum se numește vânătoarea făcută fără voie, împotriva legii?', null, 'braconaj', ['prohibiție', 'migrație'], 'Braconajul este vânătoarea sau pescuitul împotriva legii.'),
    e('Ce sunt morunul, nisetrul și păstruga?', null, 'sturioni', ['păsări de baltă', 'broaște'], 'Sunt pești din Dunăre, numiți sturioni. Azi sunt pe cale de dispariție.'),
    e('De ce se oprește pescuitul primăvara, cam două luni?', null, 'peștii își depun icrele', ['apa e prea rece', 'peștii dorm'], 'În perioada de prohibiție, peștii își depun icrele în liniște, ca să se nască pui.'),
    e('Care animal apare pe stema Moldovei și a dispărut?', null, 'bourul', ['zimbrul', 'castorul'], 'Capul de bour e pe stema Moldovei. Bourul a dispărut; zimbrul e altă specie.'),
    e('Care a fost primul parc național al României?', null, 'Retezat', ['Delta Dunării', 'Bucegi'], 'Parcul Național Retezat a fost primul parc național din țara noastră.'),
    // de gândire
    e('Într-un lac se nasc 30 de pești pe an. Câți pot fi prinși, cel mult, ca lacul să nu se golească?', 'Într-un lac se nasc treizeci de pești pe an. Câți pot fi prinși, cel mult, ca lacul să nu se golească?', 30, [60, 90], 'Dacă se prind cel mult câți pești se nasc, numărul lor nu scade.'),
    e('De ce sunt în pericol peștii care fac pui abia după mulți ani?', null, 'sunt prinși înainte de a avea pui', ['cresc prea repede', 'nu au dușmani'], 'Dacă sunt pescuiți tineri, nu mai apucă să aibă pui, iar specia se împuținează.'),
    e('O broască țestoasă înghite o pungă de plastic din mare. Ce cauză este?', null, 'poluarea', ['braconajul', 'vânătoarea cu permis'], 'Plasticul aruncat în apă poluează și îmbolnăvește viețuitoarele.'),
    e('De ce n-a putut fi readusă pasărea dodo, ca zimbrul?', null, 'nu mai trăia niciuna', ['era prea mare', 'nu-i plăcea pădurea'], 'Zimbrul a fost salvat pentru că mai trăiau câțiva. Din dodo nu mai rămăsese niciunul.'),
  ];
}
