// Educație civică, clasa a IV-a (varianta Integrală): România, membră a Uniunii Europene — toată lecția de la școală,
// spusă concis. Ce știm deja: România în sud-estul Europei, vecinii, locurile de apartenență. Europa, continentul;
// Uniunea Europeană: țări din Europa care lucrează împreună pentru pace, prietenie și o viață mai bună; 27 de țări membre,
// fiecare cu limba, drapelul, tradițiile și conducătorii ei. Cum a început: după al Doilea Război Mondial, din dorința de
// pace; cele șase țări de la început; numele din 1993; deviza „Unită în diversitate”; Ziua Europei (însemnele Uniunii au
// lecția lor). Cum lucrează: Bruxelles, Parlamentul European ales de cetățeni, limbile oficiale (și româna). România
// membră din 1 ianuarie 2007, cu Bulgaria; cetățenia europeană; vecinii din Uniune și cei care vor să intre. Ce înseamnă
// pentru noi: călătorim, învățăm, lucrăm mai ușor, proiecte între școli, fonduri europene, spațiul Schengen (2025).
// Capcane: Europa nu e Uniunea, țara își păstrează limba și drapelul, în România plătim în lei, Uniunea nu e o țară;
// proiectul european al clasei. Întâmplare: plăcuța mașinii. Varianta De bază: cl4-civica-romania-in-ue. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-romania-in-ue-integral', baza: 'cl4-civica-romania-in-ue', titlu: 'România, membră a Uniunii Europene', icon: '🇪🇺', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/tari-orase/', programa: ['4-civica-romania-in-ue'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Europa și Uniunea', 'Cum a început Uniunea', 'Cum lucrează Uniunea', 'România în Uniune', 'Ce înseamnă pentru noi', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const stea = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.38 : r; return `${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`; }).join(' ');
const cerc = (cx, cy, R, r) => Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<polygon points="${stea(cx + R * Math.sin(a), cy - R * Math.cos(a), r)}" fill="#ffcc00"/>`; }).join('');
const UE = svg(`<rect width="150" height="100" fill="#003399"/>${cerc(75, 50, 33, 6.5)}`, 150, 100);
const RO = svg('<rect width="50" height="100" fill="#002b7f"/><rect x="50" width="50" height="100" fill="#fcd116"/><rect x="100" width="50" height="100" fill="#ce1126"/>', 150, 100);
// plăcuța de înmatriculare: banda albastră cu stelele și literele RO, apoi un număr inventat
const PLACUTA = svg(`<rect x="1" y="1" width="298" height="68" rx="8" fill="#ffffff" stroke="#111" stroke-width="3"/><rect x="3" y="3" width="44" height="64" rx="6" fill="#003399"/>${cerc(25, 24, 13, 3)}<text x="25" y="60" font-size="16" font-family="Arial" font-weight="700" fill="#ffffff" text-anchor="middle">RO</text><text x="172" y="49" font-size="34" font-family="Arial" font-weight="700" fill="#111" text-anchor="middle">B 00 ABC</text>`, 300, 70);
const steag = (k, img, x, y, m = 150, l) => ({ k, img, x, y, m, h: Math.round((m * 2) / 3), ...(l ? { l } : {}) });
const placuta = (x, y, m = 300) => ({ k: 'pl', img: PLACUTA, x, y, m, h: Math.round((m * 70) / 300) });

// Pornim și Ce știm deja
const START = [ob('car', '🚗', 'mașina familiei', 170, 140, 110), placuta(430, 140, 280)];
const STIM = [et('w1', '🏘️ localitatea', 312, 45, '#bbf7d0', 21), et('w2', '🇷🇴 țara: România, în sud-estul Europei', 312, 105, '#bfdbfe', 20),
  et('w3', '🌍 continentul: Europa', 312, 165, '#fde68a', 21), et('w4', 'vecini: Ucraina, Rep. Moldova, Bulgaria, Serbia, Ungaria', 312, 260, '#fffbea', 16)];

// Europa și Uniunea
const UNIUNE = [steag('ue', UE, 150, 120, 160), et('u1', 'țări din Europa', 440, 70, '#bfdbfe', 21), et('u2', 'care lucrează împreună', 440, 130, '#bfdbfe', 21), et('u3', 'pentru pace și o viață mai bună', 440, 190, '#bfdbfe', 19),
  et('u4', '27 de țări membre', 312, 290, '#fde68a', 24)];
const MEMBRE = [et('m1', 'Franța · Germania · Italia · Spania', 312, 60, '#fffbea', 20), et('m2', 'Grecia · Austria · Polonia · …', 312, 115, '#fffbea', 20), et('m3', 'vecinii noștri: Ungaria, Bulgaria', 312, 170, '#bbf7d0', 20),
  et('m4', 'Fiecare își păstrează limba, drapelul,', 312, 255, '#fde68a', 19), et('m5', 'tradițiile și conducătorii.', 312, 300, '#fde68a', 19)];

// Cum a început Uniunea
const INCEPUT = [ob('pa', '🕊️', 'pace după război', 130, 120, 90),
  et('i1', 'La început, șase țări:', 420, 50, '#fde68a', 20), et('i2', 'Franța, Germania, Italia,', 420, 105, '#ffffff', 19), et('i3', 'Belgia, Țările de Jos, Luxemburg', 420, 155, '#ffffff', 19),
  et('i4', 'Apoi au venit tot mai multe țări.', 312, 255, '#bbf7d0', 21), et('i5', '1993: numele de Uniunea Europeană', 312, 310, '#fffbea', 19)];
const DEVIZA = [steag('ue', UE, 312, 90, 140), et('dv1', '„Unită în diversitate”', 312, 200, '#fde68a', 26), et('dv2', 'împreună, deși suntem diferiți', 312, 260, '#fffbea', 19), et('dv3', '9 mai: Ziua Europei', 312, 315, '#bfdbfe', 20)];

// Cum lucrează Uniunea
const BRUX = [ob('br', '🏛️', 'Bruxelles, capitala Belgiei', 170, 130, 110), ob('pe', '🗳️', 'Parlamentul European', 454, 130, 100),
  et('b1', 'Cetățenii aleg Parlamentul European, prin vot.', 312, 280, '#bfdbfe', 19)];
const LIMBI = [ob('l1', '🗣️', 'multe limbi', 130, 130, 90), ob('l2', '🇷🇴', 'și româna e limbă oficială', 312, 130, 90), ob('l3', '📝', 'traduceri', 494, 130, 90),
  et('l4', 'Învățăm limbi străine ca să ne înțelegem.', 312, 280, '#fde68a', 20)];

// România în Uniune
const INTRARE = [steag('ro', RO, 170, 120, 150), { k: 's', w: '➜', m: 44, x: 312, y: 120 }, steag('ue', UE, 454, 120, 150), et('i1', '1 ianuarie 2007, cu Bulgaria', 312, 255, '#fde68a', 25),
  et('i2', 'cetățeni români și cetățeni europeni', 312, 315, '#bbf7d0', 20)];
const DOUA = [steag('ro', RO, 200, 140, 150, 'drapelul României'), steag('ue', UE, 424, 140, 150, 'drapelul Uniunii'), et('d1', 'Flutură unul lângă altul.', 312, 290, '#bbf7d0', 22)];
const VECINI = [
  et('v1', '🇭🇺 Ungaria: în Uniune', 160, 60, '#bbf7d0', 20), et('v2', '🇧🇬 Bulgaria: în Uniune', 464, 60, '#bbf7d0', 20),
  et('v3', '🇺🇦 Ucraina', 110, 160, '#fef3c7', 20), et('v4', '🇲🇩 Republica Moldova', 312, 160, '#fef3c7', 20), et('v5', '🇷🇸 Serbia', 514, 160, '#fef3c7', 20),
  et('v6', 'nu sunt încă membre, dar vor să intre', 312, 240, '#fef3c7', 19),
];

// Ce înseamnă pentru noi
const NOI = [ob('n1', '🚌', 'călătorim ușor', 110, 120, 80), ob('n2', '🎓', 'învățăm', 250, 120, 80), ob('n3', '💼', 'lucrăm', 390, 120, 80), ob('n4', '🏫', 'proiecte între școli', 530, 120, 80),
  et('n5', 'în celelalte țări ale Uniunii', 312, 270, '#bbf7d0', 22)];
const FONDURI = [ob('f1', '🛣️', 'drumuri', 130, 120, 84), ob('f2', '🏫', 'școli', 312, 120, 84), ob('f3', '🏥', 'spitale', 494, 120, 84),
  et('f4', 'FONDURI EUROPENE: bani dați de Uniune', 312, 260, '#fde68a', 20), et('f5', 'panoul cu drapelul Uniunii arată asta', 312, 315, '#fffbea', 18)];
const SCHENGEN = [ob('sg1', '🛂', 'granițele', 160, 130, 100), ob('sg2', '🚗', 'fără controale', 464, 130, 100), et('sg3', '2025: România, în spațiul Schengen', 312, 280, '#bfdbfe', 21)];

// Capcane
const EUROPA = [ob('eu', '🌍', 'Europa: continentul', 170, 140, 110), steag('ue', UE, 454, 140, 140, 'Uniunea: o parte din țări'),
  et('eu1', 'Elveția, Norvegia, Serbia: în Europa, dar nu în Uniune', 312, 300, '#fde68a', 17)];
const BANI = [ob('b1', '💶', 'euro: în multe țări din Uniune', 170, 140, 100), ob('b2', '🪙', 'leul: în România', 454, 140, 100)];
const ECHIPA = [ob('e1', '⚽', 'o echipă de țări', 160, 130, 100), ob('e2', '👕', 'fiecare cu numele și tricoul ei', 464, 130, 100),
  { ...et('e3', 'Uniunea este o singură țară.', 312, 260, '#fecaca', 22), tai: true }, et('e4', 'Uniunea: țări care lucrează împreună.', 312, 320, '#bbf7d0', 20)];
const PROIECT = ['Țara: ...', 'Capitala: ...', 'Limba: ...', 'Drapelul: ...', 'O tradiție: ...'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi parcurgem toată lecția despre România și Uniunea Europeană: ce este Uniunea, cum a început, cum lucrează, de când face România parte din ea și ce înseamnă asta pentru noi.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Pe plăcuța mașinii noastre e o bandă albastră, cu stele și cu literele R și O. Ce înseamnă?' },
  { c: 'B', poza: 'arata', t: 'Literele vin de la România. Cercul de stele aurii pe albastru este semnul Uniunii Europene. Până la sfârșit, o să înțelegi de ce e acolo.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi că România se află în sud-estul Europei și are cinci vecini. Știi și că aparținem unor locuri tot mai mari: localitatea, țara. Azi facem un pas mai departe: Europa.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Pe ce continent se află România?', var: ['Europa', 'Asia', 'Africa'], corect: 'Europa', bine: 'Corect! România se află în sud-estul Europei.', rau: 'Asia și Africa sunt alte continente. România este în Europa.' }, s: { obiecte: STIM } },

  // Europa și Uniunea
  { cap: 2, c: 'B', poza: 'arata', t: 'Europa este continentul pe care trăim. Are multe țări, cu limbi, tradiții și istorii diferite. Uniunea Europeană este o uniune de țări din Europa care au hotărât să lucreze împreună, pentru pace, prietenie și o viață mai bună. Acum are douăzeci și șapte de țări membre.', s: { obiecte: UNIUNE } },
  { c: 'B', poza: 'arata', t: 'Câteva țări membre sunt Franța, Germania, Italia, Spania, Grecia, Austria, Polonia, iar dintre vecinii noștri, Ungaria și Bulgaria. Fiecare țară își păstrează limba, drapelul, tradițiile și conducătorii.', s: { obiecte: MEMBRE } },
  { c: 'B', q: { text: 'Ce este Uniunea Europeană?', var: ['o uniune de țări din Europa care lucrează împreună', 'o singură țară foarte mare', 'un continent'], corect: 'o uniune de țări din Europa care lucrează împreună', bine: 'Bravo! Țările rămân țări, dar lucrează împreună.', rau: 'Europa este continentul. Uniunea Europeană este o uniune de țări din Europa care lucrează împreună.' }, s: { obiecte: UNIUNE } },
  { c: 'B', q: { text: 'Câte țări membre are acum Uniunea Europeană?', var: [27, 6, 50], corect: 27, bine: 'Corect! Douăzeci și șapte de țări membre.', rau: 'La început au fost șase. Acum Uniunea are douăzeci și șapte de țări membre.' }, s: { obiecte: UNIUNE } },

  // Cum a început Uniunea
  { cap: 3, c: 'B', poza: 'arata', t: 'Totul a pornit după al Doilea Război Mondial, care adusese multă suferință. Oamenii voiau ca în Europa să fie pace. S-au gândit că țările care lucrează împreună rezolvă neînțelegerile prin discuții.', s: { obiecte: INCEPUT } },
  { c: 'B', poza: 'arata', t: 'La început, șase țări au pornit la drum: Franța, Germania, Italia, Belgia, Țările de Jos și Luxemburg. Apoi au venit tot mai multe. Numele de Uniunea Europeană îl poartă din o mie nouă sute nouăzeci și trei.', s: { obiecte: cu(INCEPUT, ['i1', 'i2', 'i3'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'E ca atunci când doi colegi certați lucrează la același proiect și ajung prieteni!' },
  { c: 'B', q: { text: 'De ce au început țările Europei să lucreze împreună?', var: ['ca să fie pace', 'ca să aibă o singură limbă', 'ca să devină o singură țară'], corect: 'ca să fie pace', bine: 'Corect! Uniunea s-a născut din dorința de pace.', rau: 'Țările nu au vrut o singură limbă sau o singură țară. Au vrut ca în Europa să fie pace.' }, s: { obiecte: INCEPUT } },
  { c: 'B', q: { text: 'Câte țări au pornit, la început, să lucreze împreună?', var: [6, 27, 2], corect: 6, bine: 'Bravo! Șase țări, iar apoi au venit tot mai multe.', rau: 'Douăzeci și șapte sunt acum. La început au fost șase țări.' }, s: { obiecte: INCEPUT } },
  { c: 'B', poza: 'arata', t: 'Deviza Uniunii este Unită în diversitate, adică împreună, deși suntem diferiți. Ziua Europei se sărbătorește pe nouă mai. Despre drapelul și imnul Uniunii vorbim în lecția despre însemnele ei.', s: { obiecte: DEVIZA } },

  // Cum lucrează Uniunea
  { cap: 4, c: 'B', poza: 'arata', t: 'Multe instituții ale Uniunii se află la Bruxelles, capitala Belgiei. Cetățenii din toate țările membre, deci și românii, aleg prin vot Parlamentul European. El hotărăște, împreună cu guvernele țărilor, legile Uniunii.', s: { obiecte: BRUX } },
  { c: 'C', poza: 'gandeste', t: 'Și cum se înțeleg între ei, dacă vorbesc atâtea limbi?' },
  { c: 'B', poza: 'arata', t: 'Documentele importante se traduc în toate limbile oficiale, iar limba română este una dintre ele. Și mulți oameni învață limbi străine. De aceea e bine să înveți și tu una la școală.', s: { obiecte: LIMBI } },
  { c: 'B', q: { text: 'Unde se află multe instituții ale Uniunii Europene?', var: ['la Bruxelles', 'la București', 'la Sofia'], corect: 'la Bruxelles', bine: 'Corect! Bruxelles este capitala Belgiei.', rau: 'București și Sofia sunt capitale de țări membre. Multe instituții ale Uniunii sunt la Bruxelles.' }, s: { obiecte: BRUX } },
  { c: 'B', q: { text: 'Pe cine aleg cetățenii europeni prin vot?', var: ['Parlamentul European', 'directorul școlii', 'primarul altui oraș'], corect: 'Parlamentul European', bine: 'Bravo! Și românii votează pentru Parlamentul European.', rau: 'Toți cetățenii europeni, deci și românii, aleg prin vot Parlamentul European.' }, s: { obiecte: BRUX } },

  // România în Uniune
  { cap: 5, c: 'B', poza: 'arata', t: 'România a cerut să intre în Uniune și s-a pregătit mulți ani. A devenit membră pe întâi ianuarie două mii șapte, în aceeași zi cu Bulgaria. De atunci, cetățenii români sunt și cetățeni europeni.', s: { obiecte: INTRARE } },
  { c: 'C', poza: 'bucuros', t: 'Deci noi suntem și cetățeni români, și cetățeni europeni!' },
  { c: 'B', poza: 'arata', t: 'Exact. Pe clădirile instituțiilor, drapelul Uniunii flutură alături de tricolor. Iar pe plăcuța mașinii, cercul de stele arată că mașina e înmatriculată într-o țară a Uniunii.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Din ce an este România membră a Uniunii Europene?', var: [2007, 1918, 1993], corect: 2007, bine: 'Corect! Din întâi ianuarie două mii șapte.', rau: 'O mie nouă sute optsprezece e anul Marii Uniri. România a intrat în Uniune în două mii șapte.' }, s: { obiecte: INTRARE } },
  { c: 'B', q: { text: 'Ce țară a intrat în Uniune în aceeași zi cu România?', var: ['Bulgaria', 'Serbia', 'Ucraina'], corect: 'Bulgaria', bine: 'Bravo! România și Bulgaria au intrat împreună.', rau: 'Serbia și Ucraina nu sunt încă membre. Bulgaria a intrat în aceeași zi cu România.' }, s: { obiecte: INTRARE } },
  { c: 'B', poza: 'arata', t: 'Dintre vecinii noștri, Ungaria și Bulgaria sunt în Uniune. Ucraina, Republica Moldova și Serbia nu sunt încă membre, dar vor și ele să intre.', s: { obiecte: VECINI } },
  { c: 'B', q: { text: 'Care vecin al României este membru al Uniunii Europene?', var: ['Ungaria', 'Serbia', 'Republica Moldova'], corect: 'Ungaria', bine: 'Corect! Ungaria și Bulgaria sunt vecinii noștri din Uniune.', rau: 'Serbia și Republica Moldova vor să intre, dar nu sunt încă membre. Ungaria este membră.' }, s: { obiecte: VECINI } },

  // Ce înseamnă pentru noi
  { cap: 6, c: 'B', poza: 'arata', t: 'Ce înseamnă să fii cetățean european? Poți călători, învăța și lucra mai ușor în celelalte țări ale Uniunii. Iar elevii și profesorii pot face proiecte împreună cu școli din alte țări.', s: { obiecte: NOI } },
  { c: 'C', poza: 'bucuros', t: 'Clasa verișoarei mele face un proiect cu o școală din Italia! Își scriu pe internet, cu ajutorul doamnei învățătoare.' },
  { c: 'B', poza: 'arata', t: 'Uniunea ajută și cu bani, numiți fonduri europene, la construirea și repararea unor drumuri, școli și spitale. În fața lor stă un panou cu drapelul Uniunii.', s: { obiecte: FONDURI } },
  { c: 'B', poza: 'arata', t: 'Din două mii douăzeci și cinci, România face parte și din spațiul Schengen. Asta înseamnă că, la granițele cu țările din acest spațiu, nu se mai fac controale.', s: { obiecte: SCHENGEN } },
  { c: 'B', q: { text: 'În fața unei școli renovate e un panou cu drapelul Uniunii. Ce înseamnă?', var: ['școala a fost renovată și cu bani europeni', 'școala se află în altă țară', 'școala e închisă'], corect: 'școala a fost renovată și cu bani europeni', bine: 'Bravo! Panoul arată fondurile europene folosite.', rau: 'Panoul cu drapelul Uniunii arată că lucrarea s-a făcut și cu fonduri europene.' }, s: { obiecte: FONDURI } },
  { c: 'B', q: { text: 'Ce poate face mai ușor un cetățean european?', var: ['să călătorească și să învețe în alte țări din Uniune', 'să nu mai meargă la școală', 'să nu respecte legile'], corect: 'să călătorească și să învețe în alte țări din Uniune', bine: 'Corect! Asta e o mare bucurie a cetățeniei europene.', rau: 'Cetățenia europeană nu scutește pe nimeni de școală sau de legi. Te ajută să călătorești și să înveți mai ușor.' }, s: { obiecte: NOI } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: Europa nu e același lucru cu Uniunea Europeană. Europa este continentul. Uniunea cuprinde doar o parte din țările lui. Elveția, Norvegia sau Serbia sunt în Europa, dar nu sunt în Uniune.', s: { obiecte: EUROPA } },
  { c: 'B', q: { text: 'Elveția este în Europa. Este și în Uniunea Europeană?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Nu toate țările Europei sunt în Uniune.', rau: 'Elveția este în Europa, dar nu este membră a Uniunii.' }, s: { obiecte: EUROPA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că o țară care intră în Uniune își pierde limba sau drapelul. Nu! România vorbește tot româna și are tot tricolorul.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Când a intrat în Uniune, România...', var: ['și-a păstrat limba și drapelul', 'a renunțat la limba română', 'și-a schimbat drapelul'], corect: 'și-a păstrat limba și drapelul', bine: 'Bravo! Fiecare țară își păstrează limba și drapelul.', rau: 'Țările membre nu-și pierd limba și drapelul. România și le-a păstrat.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: moneda. Multe țări din Uniune plătesc în euro, dar România folosește încă leul. Și a patra: Uniunea nu e o țară mare, ci o echipă de țări, fiecare cu conducătorii ei.', s: { obiecte: BANI } },
  { c: 'B', q: { text: 'Cu ce bani plătești la magazin, în România?', var: ['cu lei', 'cu euro', 'cu dolari'], corect: 'cu lei', bine: 'Corect! În România folosim leul.', rau: 'Euro se folosește în multe țări din Uniune, dar în România plătim cu lei.' }, s: { obiecte: BANI } },
  { c: 'C', poza: 'bucuros', t: 'Atunci Uniunea e ca o echipă în care fiecare jucător își păstrează numele și tricoul!', s: { obiecte: ECHIPA } },
  { c: 'B', q: { text: 'Uniunea Europeană este o singură țară?', var: ['nu, este o echipă de țări', 'da, o țară foarte mare'], corect: 'nu, este o echipă de țări', bine: 'Corect! Fiecare țară are conducătorii ei, dar lucrează împreună.', rau: 'Uniunea nu e o țară. Este o echipă de țări, fiecare cu conducătorii ei.' }, s: { obiecte: ECHIPA } },
  { c: 'B', poza: 'arata', t: 'Și acum, ceva de făcut: clasa ta poate face un proiect european: alegeți câteva țări din Uniune și aflați capitala, limba, drapelul și o tradiție a fiecăreia.', s: { obiecte: [steag('ue', UE, 312, 60, 90)], creta: PROIECT, cretaY: 120 } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre România și Uniunea Europeană.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Uniunea Europeană: țări din Europa care lucrează împreună, pentru pace.', 'A pornit după al Doilea Război Mondial, cu șase țări. Acum are 27.', 'Deviza: Unită în diversitate. Multe instituții sunt la Bruxelles.', 'Cetățenii aleg prin vot Parlamentul European.', 'România este membră din 1 ianuarie 2007, împreună cu Bulgaria.', 'Românii sunt și cetățeni europeni: călătoresc, învață, lucrează mai ușor.', 'Fiecare țară își păstrează limba, drapelul și tradițiile. În România plătim în lei.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['continent: o întindere mare de uscat, cu multe țări', 'uniune: țări sau oameni care se unesc', 'țară membră: țară care face parte din Uniune', 'deviză: o propoziție scurtă care spune un gând important', 'cetățean european: cetățeanul unei țări din Uniune', 'fonduri europene: bani dați de Uniune pentru lucruri utile'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Europa este continentul nostru. Uniunea Europeană este o uniune de țări din Europa care lucrează împreună pentru pace și o viață mai bună.',
    'Uniunea a pornit după al Doilea Război Mondial, cu șase țări: Franța, Germania, Italia, Belgia, Țările de Jos, Luxemburg. Acum are 27 de țări membre.',
    'Deviza Uniunii: „Unită în diversitate”. Ziua Europei: 9 mai.',
    'Multe instituții ale Uniunii sunt la Bruxelles; cetățenii aleg prin vot Parlamentul European.',
    'România este membră a Uniunii din 1 ianuarie 2007, împreună cu Bulgaria. Românii sunt și cetățeni europeni.',
    'Cetățenii europeni călătoresc, învață și lucrează mai ușor în țările Uniunii; Uniunea dă bani (fonduri) pentru drumuri, școli, spitale.',
    'Fiecare țară își păstrează limba, drapelul, tradițiile și conducătorii. În România plătim în lei, nu în euro.',
    'Nu toate țările Europei sunt în Uniune (de exemplu, Elveția, Norvegia, Serbia).',
  ],
  cuvinte: [
    { cuvant: 'continent', sens: 'o întindere mare de uscat, cu multe țări' },
    { cuvant: 'uniune', sens: 'țări sau oameni care se unesc ca să lucreze împreună' },
    { cuvant: 'țară membră', sens: 'țară care face parte din Uniunea Europeană' },
    { cuvant: 'deviză', sens: 'propoziție scurtă care spune un gând important' },
    { cuvant: 'cetățean european', sens: 'cetățeanul unei țări din Uniunea Europeană' },
    { cuvant: 'fonduri europene', sens: 'bani dați de Uniune pentru drumuri, școli, spitale' },
  ],
  intrebari: [
    { q: 'De când este România membră a Uniunii Europene?', r: 'De la 1 ianuarie 2007, împreună cu Bulgaria.' },
    { q: 'De ce s-au unit țările Europei?', r: 'Ca să fie pace și să trăiască mai bine, lucrând împreună.' },
    { q: 'Ce își păstrează o țară care intră în Uniune?', r: 'Limba, drapelul, tradițiile și conducătorii ei.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Uniunea Europeană este o uniune de țări din Europa care lucrează împreună.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Uniunea Europeană este...', null, 'o uniune de țări', ['un singur oraș', 'un continent']),
    e('În ce an a intrat România în Uniunea Europeană?', null, 2007, [1918, 1989], 'Pe întâi ianuarie două mii șapte.'),
    e('Care monedă se folosește în România?', null, 'leul', ['euro', 'dolarul'], 'România folosește încă leul.'),
    e('Care este scopul cel mai important al Uniunii?', null, 'pacea', ['războiul', 'o singură limbă'], 'Uniunea s-a născut din dorința de pace.'),
    // mediu
    e('Câte țări au pornit Uniunea, la început?', null, 'șase', ['douăzeci și șapte', 'două'], 'Franța, Germania, Italia, Belgia, Țările de Jos, Luxemburg.'),
    e('Care vecin al României este în Uniunea Europeană?', null, 'Bulgaria', ['Ucraina', 'Serbia'], 'Vecinii din Uniune: Ungaria și Bulgaria.'),
    e('Pe cine aleg cetățenii europeni prin vot?', null, 'Parlamentul European', ['regele Europei', 'directorul școlii'], 'Și românii votează pentru Parlamentul European.'),
    e('Care este deviza Uniunii Europene?', null, 'Unită în diversitate', ['Toți la fel', 'Fiecare pentru el'], 'Împreună, deși suntem diferiți.'),
    e('În ce oraș sunt multe instituții ale Uniunii?', null, 'Bruxelles', ['Paris', 'București'], 'Bruxelles este capitala Belgiei.'),
    // de gândire
    e('Norvegia este în Europa. Este și membră a Uniunii?', null, 'nu', ['da'], 'Europa este continentul; Uniunea cuprinde doar o parte din țări.'),
    e('Când a intrat în Uniune, România...', null, 'și-a păstrat limba și drapelul', ['a renunțat la limba română', 'a devenit parte din altă țară'], 'Fiecare țară își păstrează limba și drapelul.'),
    e('Un panou cu drapelul Uniunii stă în fața unui spital nou. Ce arată?', null, 'că s-a construit și cu fonduri europene', ['că spitalul e în altă țară', 'că spitalul e închis'], 'Uniunea ajută cu bani la construirea unor spitale.'),
    e('Ce înseamnă cercul de stele de pe plăcuța unei mașini din România?', null, 'că România este în Uniunea Europeană', ['că mașina e nouă', 'că mașina e foarte rapidă'], 'Cercul de stele aurii pe albastru este semnul Uniunii.'),
  ];
}
