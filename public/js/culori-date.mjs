// 🎨 Bătălia Culorilor: ce se poate debloca în Laborator (cu cristale câștigate pe întrebări) și țintele din parc.
// Același fișier e citit de aplicație și de server (care verifică prețurile și ce are copilul).
// Fără sânge și fără moarte: stropitorile sunt jucării, iar țintele stropite se spală și pleacă fericite.

/** Stropitorile. `foc` = stropi pe secundă, `dmg` = cât spală un strop, `rez` = câți stropi are rezervorul. */
export const ARME = [
  { id: 'pistol', icon: '🔫', nume: 'Pistolul cu apă', desc: 'Un jet de apă care se reumple singur.', pret: 0, foc: 5, dmg: 1, viteza: 32, rez: 30, culoare: '#38bdf8' },
  { id: 'dubla', icon: '💦', nume: 'Stropitoarea dublă', desc: 'Două jeturi deodată.', pret: 10, foc: 5, dmg: 1, viteza: 32, rez: 40, jeturi: 2, culoare: '#22d3ee' },
  { id: 'tun', icon: '🎈', nume: 'Tunul cu baloane', desc: 'Un balon cu apă care se sparge și udă tot în jur.', pret: 20, foc: 1.4, dmg: 3, viteza: 20, rez: 10, stropire: 3.2, arc: true, culoare: '#f472b6' },
];
export const ARME_VIITOARE = [
  { icon: '🫧', nume: 'Bulele de săpun' },
  { icon: '🖌️', nume: 'Pensula-curcubeu' },
  { icon: '🚿', nume: 'Raza de spumă' },
];

/** Abilitățile: una aleasă o dată. `durata` și `pauza` în secunde (saltul dublu e mereu pornit). */
export const ABILITATI = [
  { id: 'salt', icon: '🦘', nume: 'Saltul dublu', desc: 'Sari a doua oară, în aer.', pret: 8, mereu: true },
  { id: 'role', icon: '🛼', nume: 'Sprint pe role', desc: '3 secunde de viteză.', pret: 12, durata: 3, pauza: 8 },
  { id: 'scut', icon: '☂️', nume: 'Scutul-umbrelă', desc: 'Nimic nu te murdărește 5 secunde.', pret: 15, durata: 5, pauza: 12 },
];
export const ABILITATI_VIITOARE = [
  { icon: '🧲', nume: 'Magnetul de stele' },
  { icon: '📡', nume: 'Radarul' },
  { icon: '🫧', nume: 'Bula plutitoare' },
];

/** Țintele. `viata` = câți stropi le trebuie, `arunca` = de la ce distanță te stropesc ele (0 = nu aruncă). */
export const TINTE = {
  noroi: { nume: 'Pata de noroi', viata: 2, viteza: 1.6, arunca: 0, atinge: 1.7, puncte: 1, gata: 'se spală și devine floare 🌸' },
  balon: { nume: 'Monstrul din baloane', viata: 1, viteza: 2.2, arunca: 0, atinge: 0, puncte: 1, zboara: true, gata: 'se sparge în confetti și bomboane 🍬' },
  robot: { nume: 'Roboțelul', viata: 3, viteza: 1.3, arunca: 10, pauza: 3.2, puncte: 2, gata: 'scoate scântei colorate și dansează 🕺' },
  extra: { nume: 'Extraterestrul pufos', viata: 2, viteza: 2, arunca: 8, pauza: 2.6, puncte: 2, sare: true, gata: 'chicotește și pleacă acasă cu farfuria 🛸' },
};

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

/** Laboratorul: întrebări pe set și cristale pe zi. */
export const PE_SET = 5;
export const CRISTALE_PE_ZI = 20;

export const OBIECT = new Map([...ARME.map((a) => [`arma:${a.id}`, a]), ...ABILITATI.map((a) => [`abilitate:${a.id}`, a])]);
