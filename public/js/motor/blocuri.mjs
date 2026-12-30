// ⚡ Motorul „Scânteia”: cuburile (aceleași pe telefon și pe server).
// Id-urile 1–20 sunt cele din Lumea Cuburilor (public/js/lume.js, server/lume.js), ca regulile din lume-reguli.mjs
// să le spună pe nume la fel; de la 21 sunt cuburile noi ale motorului (gard, Scânteia, moara, grâul).
// fel: 'opac' (cub plin) | 'decupat' (cub cu goluri: gardul, frunzele) | 'transparent' (apa, sticla) | 'cruce' (florile, grâul)
// tex: plăcile din atlasul desenat din cod (randare3d.mjs): sus / lateral / jos
// ia: ce primește copilul când îl ia (cheia din inventar) · pune: se poate pune din inventar · protejat: nu se ia, nu se schimbă

const B = (id, cheie, nume, icon, o = {}) => ({ id, cheie, nume, icon, solid: true, fel: 'opac', ia: null, pune: false, protejat: false, ...o, tex: o.tex || { sus: cheie, lat: cheie, jos: cheie } });

export const BLOCURI = [
  null,
  B(1, 'iarba', 'Iarbă', '🌱', { tex: { sus: 'iarba-sus', lat: 'iarba-lat', jos: 'pamant' } }),
  B(2, 'pamant', 'Pământ', '🟫'),
  B(3, 'piatra', 'Piatră', '🪨', { ia: 'piatra', pune: true }),
  B(4, 'nisip', 'Nisip', '🏖️'),
  B(5, 'trunchi', 'Trunchi', '🪵', { ia: 'trunchi', pune: true, tex: { sus: 'trunchi-sus', lat: 'trunchi', jos: 'trunchi-sus' } }),
  B(6, 'frunze', 'Frunze', '🍃', { fel: 'decupat' }),
  B(7, 'scanduri', 'Scânduri', '🟧', { ia: 'scanduri', pune: true }),
  B(8, 'caramida', 'Cărămidă', '🧱', { ia: 'caramida', pune: true }),
  B(9, 'sticla', 'Sticlă', '🪟', { fel: 'transparent' }),
  B(10, 'apa', 'Apă', '💧', { fel: 'transparent', solid: false }),
  B(11, 'zapada', 'Zăpadă', '❄️'),
  B(12, 'lana-rosie', 'Lână roșie', '🟥'),
  B(13, 'lana-galbena', 'Lână galbenă', '🟨'),
  B(14, 'lana-albastra', 'Lână albastră', '🟦'),
  B(15, 'aur', 'Aur', '🥇'),
  B(16, 'diamant', 'Diamant', '💎'),
  B(17, 'lampa', 'Lampă', '💡'),
  B(18, 'trambulina', 'Trambulină', '🤸'),
  B(19, 'usa', 'Ușă', '🚪', { solid: false }),
  B(20, 'flori', 'Flori', '🌸', { fel: 'cruce', solid: false, ia: 'flori', pune: true }),
  // ---- cuburile noi ale motorului
  B(21, 'gard', 'Gard', '🪵', { fel: 'decupat', ia: 'gard', pune: true }),
  B(22, 'intrerupator', 'Întrerupător deschis', '🔘', { ia: 'intrerupator', pune: true }),
  B(23, 'intrerupator-inchis', 'Întrerupător închis', '🔘', { ia: 'intrerupator', pune: false }),
  B(24, 'bec', 'Bec', '💡', { protejat: true }),
  B(25, 'roata', 'Roată cu palete', '☸️', { ia: 'roata', pune: true }),
  B(26, 'sarma', 'Sârmă de cupru', '〰️', { ia: 'sarma', pune: true }),
  B(27, 'cupru', 'Piatră cu cupru', '🟠', { ia: 'cupru' }),
  B(28, 'grau', 'Grâu', '🌾', { fel: 'cruce', solid: false, ia: 'grau' }),
  B(29, 'scanteie', 'Piatra Scânteii', '⚡', { protejat: true }),
  B(30, 'priza', 'Priza farului', '🔌', { protejat: true }),
  B(31, 'piatra-far', 'Piatră albă', '⬜', { protejat: true }),
  B(32, 'tigla', 'Țiglă', '🟥', { protejat: true }),
];
export const MAX_ID = BLOCURI.length - 1;
export const ID = Object.fromEntries(BLOCURI.filter(Boolean).map((b) => [b.cheie, b.id]));
export const DUPA_CHEIE = Object.fromEntries(BLOCURI.filter(Boolean).map((b) => [b.cheie, b]));

export const APA = ID.apa;
export const eSolid = (v) => !!v && !!BLOCURI[v]?.solid;
export const eOpac = (v) => !!v && BLOCURI[v]?.fel === 'opac';
/** Cubul pe care îl pune un obiect din inventar (null dacă obiectul nu se pune). */
export const blocDinObiect = (cheie) => (DUPA_CHEIE[cheie]?.pune ? DUPA_CHEIE[cheie].id : null);

// obiectele care nu sunt cuburi (stau doar în inventar)
export const OBIECTE = {
  faina: { nume: 'Făină', icon: '🥣' },
  busola: { nume: 'Busolă', icon: '🧭' },
  cozonac: { nume: 'Cozonac', icon: '🍞' },
};
export const numeObiect = (k) => OBIECTE[k]?.nume || DUPA_CHEIE[k]?.nume || k;
export const iconObiect = (k) => OBIECTE[k]?.icon || DUPA_CHEIE[k]?.icon || '❔';
