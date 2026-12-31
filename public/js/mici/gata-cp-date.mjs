// 🎒 „Gata pentru clasa pregătitoare” (Acasă, 5–6 ani; propunerea 11 din analiza pieței, SARCINI r.148): 8 săptămâni
// cu câte o activitate scurtă pe zi (5 zile pe săptămână, 5–10 minute), de făcut de părinte cu copilul, mai ales fără
// ecran; unele se termină cu un joc din aplicație (`joc`: cheile din azi-gradinita.mjs, ACTIVITATI). Plus lista „Ce
// știe deja copilul”, cu două stări blânde (🌱 încă exersăm / 🌳 știe deja): fără note, fără punctaj, fără comparații.
// Cele 8 deprinderi sunt așezate pe cele 5 domenii de dezvoltare din Curriculumul pentru educația timpurie (2019).
// Le folosesc: public/js/mici/gata-cp.js (pagina părintelui și abțibildurile copilului) și server/gata-cp.js (verifică
// id-urile). Datele nu intră în pornirea aplicației: se încarcă doar când se deschide pagina.

/** Cele 5 domenii de dezvoltare (Curriculum pentru educația timpurie, 2019). */
export const DOMENII_OFICIALE = {
  fizic: 'Dezvoltarea fizică, a sănătății și igienei personale',
  socio: 'Dezvoltarea socio-emoțională',
  invatare: 'Capacități și atitudini în învățare',
  limbaj: 'Dezvoltarea limbajului, a comunicării și a premiselor citirii și scrierii',
  cognitiv: 'Dezvoltarea cognitivă și cunoașterea lumii',
};

/** Cele 8 deprinderi ale drumului. */
export const DEPRINDERI = [
  { id: 'ascult', emoji: '👂', titlu: 'Ascult și povestesc', domeniu: 'limbaj' },
  { id: 'sunete', emoji: '🔤', titlu: 'Sunetul de la început', domeniu: 'limbaj' },
  { id: 'numar', emoji: '🔢', titlu: 'Numărăm până la 10', domeniu: 'cognitiv' },
  { id: 'forme', emoji: '🔺', titlu: 'Forme, mărimi, poziții', domeniu: 'cognitiv' },
  { id: 'mana', emoji: '✏️', titlu: 'Mâna pricepută', domeniu: 'fizic' },
  { id: 'atentie', emoji: '🎯', titlu: 'Atenție și răbdare', domeniu: 'invatare' },
  { id: 'singur', emoji: '🎒', titlu: 'Mă descurc singur', domeniu: 'fizic' },
  { id: 'emotii', emoji: '😊', titlu: 'Emoții și prieteni', domeniu: 'socio' },
];

/** Cele 8 săptămâni: o temă și 5 activități (luni–vineri), câte una pe zi; fiecare deprindere vine de 5 ori, tot mai greu. */
export const SAPTAMANI = [
  { nr: 1, titlu: 'Începem ușor', emoji: '🌱', activitati: [
    { id: 'a01', d: 'ascult', emoji: '🍽️', titlu: 'Ce s-a întâmplat azi?', minute: 5,
      cum: ['La masă, întrebați-l: „Ce ai făcut azi? Spune-mi trei lucruri.”', 'Ajutați-l cu „Întâi…, apoi…, la sfârșit…”.', 'Povestiți și dumneavoastră trei lucruri din ziua dumneavoastră.'] },
    { id: 'a02', d: 'numar', emoji: '👣', titlu: 'Numărăm pașii', minute: 5, joc: 'numaram',
      cum: ['Numărați împreună pașii până la ușă sau treptele scării.', 'Copilul atinge sau calcă pe fiecare, o singură dată, în timp ce spune numărul.', 'Încercați până la 10, apoi înapoi, de la 10 la 1.'] },
    { id: 'a03', d: 'mana', emoji: '🐍', titlu: 'Șerpișori din plastilină', minute: 10, material: 'plastilină sau aluat de sare',
      cum: ['Rulați împreună „șerpișori” lungi, apoi bile mici, cât un bob de mazăre.', 'Faceți din șerpișori un cerc, o linie și un zigzag.', 'Degetele care frământă azi țin creionul mai ușor mâine.'] },
    { id: 'a04', d: 'singur', emoji: '👕', titlu: 'Mă îmbrac singur', minute: 10,
      cum: ['Seara, puneți hainele pe scaun în ordinea în care se îmbracă: întâi cele de lângă piele.', 'Dimineața, lăsați-l să se îmbrace singur, fără grabă.', 'Ajutați doar la ce chiar nu merge încă (nasturii mici, fermoarul).'] },
    { id: 'a05', d: 'emotii', emoji: '😊', titlu: 'Cum mă simt azi?', minute: 5, joc: 'gandesc',
      cum: ['Desenați patru chipuri: vesel, trist, furios, speriat.', 'Întrebați-l: „Care chip seamănă cu tine azi? De ce?”.', 'Spuneți și dumneavoastră cum vă simțiți: așa învață cuvintele emoțiilor.'] },
  ] },
  { nr: 2, titlu: 'Urechi atente', emoji: '👂', activitati: [
    { id: 'a06', d: 'sunete', emoji: '🔤', titlu: 'Cu ce sunet începe?', minute: 5,
      cum: ['Spuneți rar numele din familie: „Mmmama”, „Tttata”.', 'Întrebați: „Cu ce sunet începe?”. Spuneți sunetul („mmm”), nu numele literei („me”).', 'Încercați și cu numele lui.'] },
    { id: 'a07', d: 'forme', emoji: '🔍', titlu: 'Vânătoarea de forme', minute: 10, joc: 'gandesc',
      cum: ['Căutați prin casă un cerc (o farfurie), un pătrat (o fereastră), un triunghi și un dreptunghi (ușa).', 'Copilul arată forma cu degetul, pe margine.', 'Câte cercuri ați găsit? Numărați-le.'] },
    { id: 'a08', d: 'atentie', emoji: '🗿', titlu: 'Statuile', minute: 5, joc: 'statui',
      cum: ['Puneți o melodie și dansați.', 'Când opriți muzica, toată lumea îngheață ca o statuie.', 'Cine se mișcă nu „pierde”: încearcă din nou, la următoarea oprire.'] },
    { id: 'a09', d: 'mana', emoji: '📏', titlu: 'Fișa cu linii', minute: 10, fisa: 'linii', material: 'creion și fișa tipărită',
      cum: ['Tipăriți fișa cu linii punctate (butonul de mai jos).', 'Copilul trage linia de la steluță la căsuță, fără să ridice creionul.', 'Ajutați-l să țină creionul cu trei degete: degetul mare, arătătorul și mijlociul.'] },
    { id: 'a10', d: 'ascult', emoji: '📖', titlu: 'Povestea pe trei cartonașe', minute: 10, joc: 'povesti',
      cum: ['Citiți o poveste din „📚 Împreună” sau ascultați una în aplicație.', 'Rugați-l să o spună cu „Întâi…, apoi…, la sfârșit…”.', 'Nu-l corectați pe parcurs: lăudați-l pentru ce și-a amintit.'] },
  ] },
  { nr: 3, titlu: 'Număr și potrivesc', emoji: '🔢', activitati: [
    { id: 'a11', d: 'numar', emoji: '🥄', titlu: 'Masa pentru toată familia', minute: 5,
      cum: ['Rugați-l să pună masa: câte o lingură pentru fiecare om.', 'Întrebați: „Câți suntem? Câte linguri ai pus?”.', 'Dacă mai vine cineva, câte linguri mai trebuie?'] },
    { id: 'a12', d: 'singur', emoji: '🎒', titlu: 'Ghiozdanul de probă', minute: 10, material: 'un rucsac, un penar, un caiet, o sticlă cu apă',
      cum: ['Pregătiți împreună un rucsac ca de școală: penar, caiet, sticlă cu apă, o gustare.', 'Copilul deschide și închide singur fermoarul rucsacului și al penarului.', 'Lăsați-l să-l poarte prin casă câteva minute: e al lui.'] },
    { id: 'a13', d: 'sunete', emoji: '🧳', titlu: 'Valiza cu sunetul S', minute: 10,
      cum: ['Căutați prin casă trei lucruri care încep cu „sss”: săpun, sare, sticlă, scaun.', 'Le puneți într-o cutie, „valiza sunetului S”.', 'Mâine încercați alt sunet: „mmm” sau „ppp”.'] },
    { id: 'a14', d: 'emotii', emoji: '🎲', titlu: 'Pe rând, la un joc', minute: 10,
      cum: ['Jucați un joc simplu de masă, cu zarul sau cu cărți.', 'Spuneți cu voce tare: „E rândul meu”, „E rândul tău”.', 'La sfârșit, oricine a câștigat, vă dați mâna: „Joc frumos!”.'] },
    { id: 'a15', d: 'forme', emoji: '🥣', titlu: 'Mic, mijlociu, mare', minute: 5,
      cum: ['Puneți pe masă trei căni, trei pantofi sau trei linguri de mărimi diferite.', 'Copilul le așază de la cel mai mic la cel mai mare.', 'Apoi invers, de la mare la mic.'] },
  ] },
  { nr: 4, titlu: 'Pas cu pas', emoji: '👣', activitati: [
    { id: 'a16', d: 'atentie', emoji: '🧺', titlu: 'Ce lipsește?', minute: 5,
      cum: ['Puneți cinci obiecte mici pe o tavă și lăsați-l să le privească.', 'Acoperiți tava, luați unul și descoperiți-o.', '„Ce lipsește?” Apoi schimbați rolurile.'] },
    { id: 'a17', d: 'ascult', emoji: '🎯', titlu: 'Două lucruri, unul după altul', minute: 5,
      cum: ['Spuneți-i două lucruri de făcut, la rând: „Atinge nasul, apoi sari o dată.”', 'Dacă merge ușor, încercați trei.', 'Apoi el vă dă instrucțiuni dumneavoastră.'] },
    { id: 'a18', d: 'mana', emoji: '🌊', titlu: 'Fișa cu valuri', minute: 10, fisa: 'valuri', material: 'creion și fișa tipărită',
      cum: ['Tipăriți fișa cu valuri punctate.', 'Copilul merge pe puncte, încet, de la stânga la dreapta, ca la scris.', 'Apoi poate colora marea de sub valuri.'] },
    { id: 'a19', d: 'numar', emoji: '✋', titlu: 'Până la 10, pe degete', minute: 5,
      cum: ['Arătați-i 7 degete. „Câte vezi?”', '„Câte mai trebuie până la 10?” Numărați împreună degetele strânse.', 'Încercați cu alte numere până la 10.'] },
    { id: 'a20', d: 'singur', emoji: '🧼', titlu: 'Singur la baie', minute: 5,
      cum: ['Exersați toți pașii: toaleta, tras apa, spălatul pe mâini cu săpun.', 'Spălatul durează cât cântecul „La mulți ani” cântat de două ori.', 'Apoi se șterge singur pe prosop.'] },
  ] },
  { nr: 5, titlu: 'Prieteni și cuvinte', emoji: '🤝', activitati: [
    { id: 'a21', d: 'emotii', emoji: '🎈', titlu: 'Respirația balonului', minute: 5,
      cum: ['Exersați împreună trei pași: „Mă opresc ca o statuie.”, „Respir adânc de trei ori, ca și cum aș umfla un balon.”', 'Apoi copilul spune ce simte: „Sunt furios pentru că…”.', 'Exersați într-un moment liniștit, ca să-i știe când are nevoie.'] },
    { id: 'a22', d: 'sunete', emoji: '👏', titlu: 'Bătăi din palme pe silabe', minute: 5,
      cum: ['Spuneți rar cuvinte și bateți din palme la fiecare bucată: ma-ma (2), pi-si-că (3).', 'Încercați numele lui și numele colegilor.', 'Care cuvânt are cele mai multe bătăi?'] },
    { id: 'a23', d: 'forme', emoji: '🧸', titlu: 'Sus, jos, lângă, sub', minute: 5, joc: 'umbra',
      cum: ['Dați-i indicații: „Pune ursulețul sub masă.” „Pune cartea lângă pernă.”', 'Folosiți: sus, jos, în, pe, sub, lângă, în fața, în spatele.', 'Apoi el vă dă indicații dumneavoastră.'] },
    { id: 'a24', d: 'atentie', emoji: '🃏', titlu: 'Perechi', minute: 10, joc: 'perechi',
      cum: ['Jucați „Perechi” cu cărți de joc (cu fața în jos) sau în aplicație.', 'Copilul întoarce câte două și caută cele la fel.', 'Lăudați răbdarea: „Ai ținut minte unde era!”.'] },
    { id: 'a25', d: 'ascult', emoji: '🕵️', titlu: 'Ghicește ce e', minute: 5,
      cum: ['Descrieți un obiect din cameră în trei indicii: „E rotund, e pe perete, are limbi.”', 'Copilul ghicește (ceasul).', 'Apoi el descrie un obiect, iar dumneavoastră ghiciți.'] },
  ] },
  { nr: 6, titlu: 'Mâini și numere', emoji: '✋', activitati: [
    { id: 'a26', d: 'mana', emoji: '⭕', titlu: 'Fișa cu bucle', minute: 10, fisa: 'cercuri', material: 'creion și fișa tipărită',
      cum: ['Tipăriți fișa cu cercuri și bucle punctate.', 'Copilul pornește de sus și merge pe puncte, fără grabă.', 'Dacă iese strâmb, e bine: mâna învață.'] },
    { id: 'a27', d: 'numar', emoji: '🔎', titlu: 'Cifrele din jurul nostru', minute: 10,
      cum: ['Căutați cifre în casă și pe stradă: pe ceas, pe telecomandă, în lift, pe autobuz.', 'Copilul le spune pe cele pe care le recunoaște.', 'Pentru fiecare cifră găsită, bateți din palme de atâtea ori.'] },
    { id: 'a28', d: 'singur', emoji: '🥪', titlu: 'Gustarea mea', minute: 5,
      cum: ['Dați-i gustarea într-o cutie, ca la școală.', 'Copilul o deschide singur, mănâncă la masă și strânge după el.', 'Exersați și sticla cu apă: deschide, bea, închide.'] },
    { id: 'a29', d: 'sunete', emoji: '🎵', titlu: 'Rimează sau nu?', minute: 5,
      cum: ['Spuneți două cuvinte: „pisică – furnică”. Se potrivesc la sfârșit? (Da.)', '„Pisică – masă”? (Nu.)', 'Găsiți împreună cuvinte care se potrivesc cu „ploaie”.'] },
    { id: 'a30', d: 'emotii', emoji: '🙋', titlu: 'Vrei să te joci cu mine?', minute: 5,
      cum: ['Jucați un joc de rol: el e copilul nou, dumneavoastră sunteți un coleg.', 'Exersați: „Bună, eu sunt… Vrei să te joci cu mine?”.', 'Și ce facem dacă celălalt spune „nu acum”: căutăm alt joc sau alt prieten.'] },
  ] },
  { nr: 7, titlu: 'Gândim împreună', emoji: '🧠', activitati: [
    { id: 'a31', d: 'forme', emoji: '🔁', titlu: 'Ce urmează?', minute: 5, joc: 'gandesc',
      cum: ['Faceți un șir cu nasturi, cuburi sau linguri: roșu, albastru, roșu, albastru…', '„Ce urmează?” Copilul continuă șirul.', 'Apoi el face un șir, iar dumneavoastră îl continuați.'] },
    { id: 'a32', d: 'atentie', emoji: '🧩', titlu: 'Până la capăt', minute: 10, joc: 'puzzle',
      cum: ['Alegeți un puzzle sau un desen și lucrați la el 10 minute, cu telefoanele puse deoparte.', 'Dacă vrea să se ridice, spuneți: „Încă puțin, terminăm colțul ăsta.”', 'La sfârșit, admirați împreună ce a terminat.'] },
    { id: 'a33', d: 'ascult', emoji: '🤔', titlu: 'Ce ai fi făcut tu?', minute: 10,
      cum: ['Citiți o poveste pentru 5–6 ani din „📚 Împreună”.', 'Puneți întrebarea de la sfârșit: „Ce ai fi făcut tu?”.', 'Ascultați-l până la capăt și întrebați „De ce?”. Nu există răspuns greșit.'] },
    { id: 'a34', d: 'mana', emoji: '⚡', titlu: 'Fișa cu zigzag', minute: 10, fisa: 'zigzag', material: 'creion și fișa tipărită',
      cum: ['Tipăriți fișa cu zigzag punctat.', 'Copilul merge pe puncte, apoi scrie (copiază) prima literă a numelui lui, de pe fișă.', 'Lăudați încercarea, nu forma literei.'] },
    { id: 'a35', d: 'numar', emoji: '🫘', titlu: 'Tot atâtea', minute: 5,
      cum: ['Puneți pe masă câteva boabe de fasole (până la 10).', 'Copilul numără și pune tot atâția nasturi lângă ele, câte unul lângă fiecare boabă.', '„Unde sunt mai multe?” Numărați din nou ca să verificați.'] },
  ] },
  { nr: 8, titlu: 'Gata de drum', emoji: '🏫', activitati: [
    { id: 'a36', d: 'singur', emoji: '🙋', titlu: 'Cer ajutor', minute: 5,
      cum: ['Exersați propozițiile care ajută la școală: „Vă rog, mă puteți ajuta?”, „Unde este toaleta?”.', 'Jucați-vă de-a școala: dumneavoastră sunteți doamna învățătoare.', 'Spuneți-i că a cere ajutor e curaj, nu rușine.'] },
    { id: 'a37', d: 'emotii', emoji: '👋', titlu: 'Ritualul de „la revedere”', minute: 5,
      cum: ['Inventați împreună un „la revedere” al vostru: o îmbrățișare, un semn, o vorbă.', 'Spuneți mereu când veniți: „Ne vedem după prânz.”', 'Vorbiți despre școală cu bucurie, fără să-l speriați.'] },
    { id: 'a38', d: 'sunete', emoji: '🔠', titlu: 'Litera numelui meu', minute: 10,
      cum: ['Scrieți-i numele cu litere mari, pe o foaie.', 'Căutați prima literă a numelui pe cutii, pe afișe, în cărți.', 'De câte ori ați găsit-o? Numărați.'] },
    { id: 'a39', d: 'forme', emoji: '📐', titlu: 'Forme din bețișoare', minute: 10, material: 'bețișoare sau creioane',
      cum: ['Faceți un triunghi din 3 bețișoare și un pătrat din 4.', 'Câte bețișoare trebuie pentru o căsuță (un pătrat cu un triunghi deasupra)?', 'Lăsați-l să inventeze o formă nouă.'] },
    { id: 'a40', d: 'atentie', emoji: '🦁', titlu: '„Kooli spune”', minute: 5, joc: 'miscare',
      cum: ['Dați comenzi: „Kooli spune: sari!” Copilul face doar dacă ați spus „Kooli spune”.', '„Bate din palme!” (fără „Kooli spune”): stă nemișcat.', 'Apoi schimbați rolurile.'] },
  ] },
];

export const ACTIVITATI = SAPTAMANI.flatMap((s) => s.activitati.map((a, k) => ({ ...a, saptamana: s.nr, zi: k + 1 })));

/** 📋 „Ce știe deja copilul”: câte două lucruri pe deprindere; părintele bifează doar dacă vrea, fără note. */
export const LISTA = [
  { id: 'l01', d: 'ascult', text: 'Ascultă o poveste scurtă până la capăt.' },
  { id: 'l02', d: 'ascult', text: 'Povestește ce a făcut azi, în câteva propoziții.' },
  { id: 'l03', d: 'sunete', text: 'Spune cu ce sunet începe numele lui.' },
  { id: 'l04', d: 'sunete', text: 'Bate din palme silabele unui cuvânt.' },
  { id: 'l05', d: 'numar', text: 'Numără 10 obiecte, atingând fiecare obiect o dată.' },
  { id: 'l06', d: 'numar', text: 'Recunoaște cifrele de la 1 la 5.' },
  { id: 'l07', d: 'forme', text: 'Numește cercul, pătratul și triunghiul.' },
  { id: 'l08', d: 'forme', text: 'Așază trei lucruri de la cel mai mic la cel mai mare.' },
  { id: 'l09', d: 'mana', text: 'Ține creionul cu trei degete.' },
  { id: 'l10', d: 'mana', text: 'Merge cu creionul pe o linie punctată.' },
  { id: 'l11', d: 'atentie', text: 'Lucrează 10 minute la ceva, fără să se ridice.' },
  { id: 'l12', d: 'atentie', text: 'Face două lucruri cerute, unul după altul.' },
  { id: 'l13', d: 'singur', text: 'Se îmbracă și se încalță aproape singur.' },
  { id: 'l14', d: 'singur', text: 'Merge singur la toaletă și se spală pe mâini.' },
  { id: 'l15', d: 'emotii', text: 'Spune în cuvinte când e supărat sau trist.' },
  { id: 'l16', d: 'emotii', text: 'Își așteaptă rândul într-un joc.' },
];

/** Cele două stări ale listei (fără „nu știe”: ce nu e bifat încă nu înseamnă nimic). */
export const STARI = { exersam: '🌱 Încă exersăm', stie: '🌳 Știe deja' };

/** Abțibildurile copilului: câte unul pentru fiecare activitate făcută (în ordine; nu se pierd, nu se cumpără). */
export const ABTIBILDURI = ['🦊', '🐻', '🐰', '🦉', '🐢', '🐝', '🐞', '🦋', '🐸', '🐧', '🐼', '🦁', '🐨', '🐙', '🐳', '🦄', '🌻', '🍓', '🍎', '🌈',
  '⭐', '🌙', '☀️', '🎈', '🚀', '🚂', '⛵', '🎨', '🎵', '📚', '🧩', '🪁', '🏰', '🌳', '🍄', '🐿️', '🦔', '🐬', '🦒', '🎒'];

const ID_ACT = new Set(ACTIVITATI.map((a) => a.id));
const ID_LISTA = new Set(LISTA.map((x) => x.id));
export const esteActivitate = (id) => ID_ACT.has(String(id));
export const esteInLista = (id) => ID_LISTA.has(String(id));
/** Prima activitate nefăcută (în ordinea drumului), sau null când sunt gata toate. Fără calendar: o zi lipsă nu schimbă nimic. */
export const urmatoarea = (facute) => ACTIVITATI.find((a) => !facute.includes(a.id)) || null;

// ✏️ Fișele de tipărit (linii punctate, ca la grădiniță), pentru activitățile cu `fisa`.
const PUNCTE = 'fill="none" stroke="#8a8a9a" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 13"';
function randuri(fel) {
  const l = [];
  for (let r = 0; r < 6; r++) {
    const y = 150 + r * 130;
    let d = '';
    if (fel === 'linii') d = `M90 ${y} H620`;
    else if (fel === 'valuri') { d = `M90 ${y}`; for (let x = 90; x < 620; x += 106) d += ` q26.5 -45 53 0 t53 0`; }
    else if (fel === 'zigzag') { d = `M90 ${y + 25}`; for (let x = 90; x < 620; x += 66) d += ` l33 -50 l33 50`; }
    if (fel === 'cercuri') for (let k = 0; k < 6; k++) l.push(`<circle cx="${130 + k * 90}" cy="${y}" r="32" ${PUNCTE}/>`);
    else l.push(`<path d="${d}" ${PUNCTE}/>`);
    l.push(`<circle cx="60" cy="${y}" r="12" fill="#f4b400"/>`); // de aici pornește creionul
  }
  return l.join('');
}
/** Fișa A4 (SVG): 6 rânduri punctate; la zigzag, și prima literă a numelui, punctată, de copiat. */
export function fisaSvg(fel, nume = '') {
  const lit = fel === 'zigzag' && nume ? nume.trim()[0].toLocaleUpperCase('ro-RO') : '';
  const litera = lit ? `<text x="350" y="980" font-size="190" font-family="Arial, sans-serif" font-weight="700" text-anchor="middle" ${PUNCTE.replace('stroke-width="5"', 'stroke-width="4"')}>${lit}</text>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 ${lit ? 1020 : 940}" role="img" aria-label="Fișă de tras pe puncte">`
    + `<text x="40" y="60" font-size="30" font-family="Arial, sans-serif" fill="#333">${nume ? `Numele: ${nume}` : 'Numele: ________'}</text>${randuri(fel)}${litera}</svg>`;
}
