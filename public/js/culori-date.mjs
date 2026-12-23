// 🎨 Bătălia Culorilor: ce se poate debloca în Laborator (cu bănuți 💰, singura monedă a copilului) și țintele din parc.
// Același fișier e citit de aplicație și de server (care verifică prețurile și ce are copilul).
// Fără sânge și fără moarte: stropitorile sunt jucării, iar țintele stropite se spală și pleacă fericite.

/** Stropitorile. `foc` = stropi pe secundă, `dmg` = cât spală un strop, `rez` = câți stropi are rezervorul. */
export const ARME = [
  { id: 'pistol', icon: '🔫', nume: 'Pistolul cu apă', desc: 'Un jet de apă care se reumple singur.', pret: 0, foc: 5, dmg: 1, viteza: 32, rez: 30, culoare: '#38bdf8' },
  { id: 'dubla', icon: '💦', nume: 'Stropitoarea dublă', desc: 'Două jeturi deodată.', pret: 10, foc: 5, dmg: 1, viteza: 32, rez: 40, jeturi: 2, culoare: '#22d3ee' },
  { id: 'tun', icon: '🎈', nume: 'Tunul cu baloane', desc: 'Un balon cu apă care se sparge și udă tot în jur.', pret: 20, foc: 1.4, dmg: 3, viteza: 20, rez: 10, stropire: 3.2, arc: true, culoare: '#f472b6' },
  { id: 'bule', icon: '🫧', nume: 'Bulele de săpun', desc: 'Bule mari care caută singure ținta.', pret: 25, foc: 2.2, dmg: 2, viteza: 13, rez: 16, urmareste: true, culoare: '#e0f2fe' },
  { id: 'pensula', icon: '🖌️', nume: 'Pensula-curcubeu', desc: 'Trei jeturi în evantai, în toate culorile.', pret: 35, foc: 4, dmg: 1, viteza: 30, rez: 45, jeturi: 3, evantai: true, curcubeu: true, culoare: '#f472b6' },
  { id: 'spuma', icon: '🚿', nume: 'Raza de spumă', desc: 'Un jet des de spumă, de aproape.', pret: 45, foc: 12, dmg: 0.6, viteza: 26, rez: 60, scurt: 0.5, culoare: '#f8fafc' },
];
export const ARME_VIITOARE = [];

/** Abilitățile: una aleasă o dată. `durata` și `pauza` în secunde (saltul dublu e mereu pornit). */
export const ABILITATI = [
  { id: 'salt', icon: '🦘', nume: 'Saltul dublu', desc: 'Sari a doua oară, în aer.', pret: 8, mereu: true },
  { id: 'role', icon: '🛼', nume: 'Sprint pe role', desc: '3 secunde de viteză.', pret: 12, durata: 3, pauza: 8 },
  { id: 'scut', icon: '☂️', nume: 'Scutul-umbrelă', desc: 'Nimic nu te murdărește 5 secunde.', pret: 15, durata: 5, pauza: 12 },
  { id: 'magnet', icon: '🧲', nume: 'Magnetul de apă', desc: 'Stropitoarea se umple de două ori mai repede.', pret: 18, mereu: true },
  { id: 'radar', icon: '📡', nume: 'Radarul', desc: 'O săgeată îți arată unde e cea mai apropiată țintă.', pret: 20, mereu: true },
  { id: 'bula', icon: '🫧', nume: 'Bula plutitoare', desc: 'Plutești 4 secunde deasupra parcului.', pret: 25, durata: 4, pauza: 10 },
];
export const ABILITATI_VIITOARE = [];

/** Costumele: doar de frumusețe (nu schimbă jocul). `cap` = ce poartă pe cap, `mantie` = culoarea mantiei. */
export const COSTUME = [
  { id: 'sapca', icon: '🧢', nume: 'Șapca de vară', desc: 'O șapcă albastră, pentru zilele cu soare.', pret: 6, cap: '🧢' },
  { id: 'coronita', icon: '👑', nume: 'Coronița', desc: 'Ca a șefilor, dar mai mică.', pret: 12, cap: '👑' },
  { id: 'joben', icon: '🎩', nume: 'Jobenul de magician', desc: 'Abracadabra, totul e curat!', pret: 15, cap: '🎩' },
  { id: 'mantie', icon: '🦸', nume: 'Mantia de supererou', desc: 'O mantie roșie care flutură când alergi.', pret: 20, mantie: '#ef4444' },
  { id: 'casca', icon: '🧑‍🚀', nume: 'Casca de astronaut', desc: 'Perfectă pentru Baza de pe Lună.', pret: 25, casca: true },
  { id: 'curcubeu', icon: '🌈', nume: 'Urma-curcubeu', desc: 'Lași o dâră de culori pe unde alergi.', pret: 30, urma: true },
];

/** Arena „Pictează cu Kooli”: cine colorează mai mult din teren în PICTEAZA_SEC secunde. */
export const PICTEAZA_SEC = 90;
export const stelePictura = (eu, kooli) => (eu > kooli ? (eu - kooli >= 15 ? 3 : 2) : eu >= 25 ? 1 : 0);

/** Țintele. `viata` = câți stropi le trebuie, `arunca` = de la ce distanță te stropesc ele (0 = nu aruncă). */
export const TINTE = {
  noroi: { nume: 'Pata de noroi', viata: 2, viteza: 1.6, arunca: 0, atinge: 1.7, puncte: 1, gata: 'se spală și devine floare 🌸' },
  balon: { nume: 'Monstrul din baloane', viata: 1, viteza: 2.2, arunca: 0, atinge: 0, puncte: 1, zboara: true, gata: 'se sparge în confetti și bomboane 🍬' },
  robot: { nume: 'Roboțelul', viata: 3, viteza: 1.3, arunca: 10, pauza: 3.2, puncte: 2, gata: 'scoate scântei colorate și dansează 🕺' },
  extra: { nume: 'Extraterestrul pufos', viata: 2, viteza: 2, arunca: 8, pauza: 2.6, puncte: 2, sare: true, gata: 'chicotește și pleacă acasă cu farfuria 🛸' },
};

/** Șefii prietenoși de la valul 10 (în lumile 2–5): mari, cu multă „murdărie”; spălați, devin prietenii copilului. */
export const SEFI = {
  nisip: { nume: 'Regele Nisipului', baza: 'noroi', culoare: '#d6a85c', viata: 30, viteza: 1.2, arunca: 11, pauza: 1.7, puncte: 10, gata: 'se scutură de nisip, râde și îți face cu mâna 👋' },
  yeti: { nume: 'Yeti cel Pufos', baza: 'extra', culoare: '#e0f2fe', viata: 36, viteza: 1.6, arunca: 10, pauza: 1.6, puncte: 10, sare: true, gata: 'chicotește și îți dă un bulgăre de zăpadă curat ⛄' },
  robotel: { nume: 'Robotul Uriaș', baza: 'robot', culoare: '#64748b', viata: 42, viteza: 1.1, arunca: 13, pauza: 1.4, puncte: 10, gata: 'face o piruetă și cântă un cântecel 🎶' },
  capitan: { nume: 'Căpitanul Pufos', baza: 'extra', culoare: '#a855f7', viata: 48, viteza: 1.7, arunca: 12, pauza: 1.3, puncte: 10, sare: true, gata: 'salută din farfuria-mamă și te cheamă în vizită 🛸' },
};

/** Lumile: se deschid pe rând, cu ⭐⭐ în lumea dinainte. `gravitatie` mai mică pe Lună. */
export const LUMI = [
  { id: 'parc', icon: '🌳', nume: 'Parcul', loc: 'parcul', curat: 'Tot parcul e curat!', desc: 'Parcul cu fântână, unde a început totul.', sef: null, cer: '#a5dcff', sol: '#86c95b', alee: '#e8d7a8', gard: '#3f8f3a' },
  { id: 'plaja', icon: '🏖️', nume: 'Plaja', loc: 'plaja', curat: 'Toată plaja e curată!', desc: 'Nisip, palmieri și castele. La final vine Regele Nisipului.', sef: 'nisip', cer: '#7dd3fc', sol: '#f5deb3', alee: '#fde68a', gard: '#a16207' },
  { id: 'iarna', icon: '❄️', nume: 'Dealul cu zăpadă', loc: 'dealul', curat: 'Tot dealul e alb și curat!', desc: 'Brazi, oameni de zăpadă și Yeti cel Pufos.', sef: 'yeti', cer: '#dbeafe', sol: '#f1f5f9', alee: '#cbd5e1', gard: '#64748b' },
  { id: 'oras', icon: '🏙️', nume: 'Piața orașului', loc: 'piața', curat: 'Toată piața e curată!', desc: 'Clădiri colorate, felinare și Robotul Uriaș.', sef: 'robotel', cer: '#bfdbfe', sol: '#9ca3af', alee: '#e5e7eb', gard: '#475569' },
  { id: 'luna', icon: '🌙', nume: 'Baza de pe Lună', loc: 'baza', curat: 'Toată baza e curată!', desc: 'Sari mai sus! Acolo te așteaptă Căpitanul Pufos.', sef: 'capitan', cer: '#1e1b4b', sol: '#a8a29e', alee: '#d6d3d1', gard: '#57534e', gravitatie: 9 },
];
export const STELE_DESCHIDE = 2; // ⭐⭐ într-o lume deschid lumea următoare

/** Lada-întrebare: apare la începutul acestor valuri; răspunsul bun dă „super-apa” atâtea secunde. */
export const LADA_VALURI = [3, 6, 9];
export const SUPER_SEC = 12;

/** Valul n (de la 1): câte ținte și de care. Din valul 10 parcul e curat de tot. */
export const VALURI = 10;
export function val(n) {
  const k = Math.max(1, Math.min(VALURI, n));
  const out = [];
  const pune = (tip, cate) => {
    for (let i = 0; i < cate; i++) out.push(tip);
  };
  pune('noroi', 3 + k);
  if (k >= 2) pune('balon', 1 + Math.floor(k / 2));
  if (k >= 3) pune('robot', Math.floor((k - 1) / 2));
  if (k >= 4) pune('extra', Math.floor((k - 2) / 2));
  return out;
}

/** Steluțele unei runde, după valurile curățate. */
export const stele = (valuri) => (valuri >= VALURI ? 3 : valuri >= 6 ? 2 : valuri >= 3 ? 1 : 0);

/** Laboratorul: întrebări pe set și câți bănuți se pot câștiga acolo pe zi (un bănuț la fiecare răspuns bun). */
export const PE_SET = 5;
export const BANUTI_PE_ZI = 10;

export const OBIECT = new Map([...ARME.map((a) => [`arma:${a.id}`, a]), ...ABILITATI.map((a) => [`abilitate:${a.id}`, a]), ...COSTUME.map((a) => [`costum:${a.id}`, a])]);
