// 🎭 Teatrul lui Kooli: ce există (personaje, emoții, gesturi, locuri, recuzită, episoade). Modul pur, fără DOM.
// Proporțiile sunt AICI, nu în scene (docs/desene-animate.md §3.5): același personaj are aceeași mărime în orice cadru.

/** Înălțimea lui Kooli în lumea scenei (1600 × 900): toate celelalte se socotesc față de el. */
export const KOOLI_H = 250;
export const LUME = { w: 1600, h: 900 };

// voce: vocea existentă (docs/desene-animate.md §3.2); `provizoriu`: alegerea e încă deschisă (§9), de confirmat de Flavian
// fata: [ochii, gura], ca fracție din înălțime, de la tălpi (pentru regula „fața vorbitorului e în cadru”).
export const PERSONAJE = {
  kooli: { fata: [0.5, 0.31], nume: 'Kooli', inaltime: 1, voce: 'Geo (Povestitorul, vocea de băiat din povești; hotărârea lui Flavian, 30.12.2026)', vocId: 'flT7eoDJclYSobTEQL4e' },
  zum: { fata: [0.63, 0.47], nume: 'Zum', inaltime: 0.25, zboara: true, voce: 'Madie cu tonul ridicat, voce de personaj mic (hotărârea lui Flavian, 30.12.2026)', vocId: 'QGk6UMZazFYyWEsvSHfA' },
  bombanel: { fata: [0.55, 0.31], nume: 'Bombănel', inaltime: 0.9, lat: 1.4, zboara: true, voce: 'Bogdan (melancolic) cu tonul ridicat, voce de copil (hotărârea lui Flavian, 30.12.2026)', vocId: '5asM3ZxsegvXfXI5vqKQ' },
  ana: { fata: [0.74, 0.635], nume: 'Ana', inaltime: 1.1, voce: 'Amalia (voce de desene animate; hotărârea lui Flavian, 30.12.2026)', vocId: '1D1BR2SGxr72ra3HeuvX' },
  matei: { fata: [0.74, 0.635], nume: 'Matei', inaltime: 1.1, voce: 'Mihai Andrei cu tonul ridicat, voce de copil (hotărârea lui Flavian, 30.12.2026)', vocId: 'tdTvP98xlO1jnpK9k3dS' },
  inimi: { fata: [0.72, 0.59], nume: 'Inimi', inaltime: 0.9, voce: 'Antonia', vocId: '3z9q8Y7plHbvhDZehEII' },
  bufi: { fata: [0.61, 0.52], nume: 'Bufi', inaltime: 1.0, voce: 'Vasile Poenaru', vocId: '9nKRcmsd1bEJbszIZ2HO' },
  ursi: { fata: [0.85, 0.705], nume: 'Ursi', inaltime: 1.3, voce: 'Livox Resonance, groasă și caldă (hotărârea lui Flavian, 30.12.2026)', vocId: 'em7RVQKNquZP4In6lbBA' },
  banu: { fata: [0.73, 0.53], nume: 'Banu', inaltime: 0.9, voce: 'Ciprian Pop', vocId: 'h3aQ5g69oxB0wpernpfx' },
};

/** Emoțiile păpușilor (ochi, sprâncene, gura închisă). */
export const EMOTII = ['neutru', 'fericit', 'trist', 'mirat', 'ganditor', 'speriat', 'bosumflat', 'curios', 'jenat'];
/** Pozițiile brațelor. */
export const GESTURI = ['jos', 'salut', 'barbie', 'palma', 'sus', 'arata', 'incrucisat', 'ochi', 'gura', 'floare', 'lumanare', 'palnie', 'tine', 'numara'];
/** Mișcări scurte ale corpului (nu schimbă gura). */
export const MISCARI = ['da', 'rade', 'sari', 'tumba', 'tremura', 'umfla', 'apleaca', 'respira', 'lacrima', 'sclipeste', 'leagana'];
export const PRIVIRI = ['fata', 'camera', 'stanga', 'dreapta', 'sus', 'jos'];
export const LOCURI = ['poienita', 'poienita-zori', 'nisip', 'cer', 'bucatarie', 'biblioteca', 'casa-ursi', 'parc', 'piata'];
export const RECUZITA = ['castel', 'galeata', 'felinar', 'cartonas', 'curcubeu', 'scara-curcubeu', 'martisor', 'punct', 'ghem', 'tava', 'carte', 'ghiocel', 'manusa', 'moneda', 'poze', 'masa', 'tejghea', 'sclipici'];
export const PLOI = ['usoara', 'tare', 'buna'];
export const MUZICI = ['generic', 'blanda', 'vesela', 'cautare', 'cantec', 'final'];
export const SUNETE = ['brrrum', 'picaturi', 'clic', 'nota', 'sclipici', 'pas', 'fâș'];
/** Cadrele camerei: cât de aproape (z) față de planul larg. */
export const CAMERE = { larg: 1, mediu: 1.55, aproape: 2.3, 'foarte-aproape': 3.6 }; // foarte-aproape: pentru Zum (e mică)

/** Episoadele (lista din aplicație). `varsta`: treapta [de la, până la] ani. */
export const EPISOADE = [
  { id: 'norul-care-bombanea', titlu: 'Norul care bombănea', serie: 'Kooli și Zum', varsta: [3, 6], minute: 5, nr: 1 },
  { id: 'martisorul-pierdut', titlu: 'Mărțișorul pierdut', serie: 'Kooli Fulger', varsta: [6, 8], minute: 5, nr: 15 },
];
export const fisierEpisod = (id) => `/js/teatru/episoade/${id}.json`;

/** Episoadele potrivite unei vârste (3–6 ani pe /mici; acasă 6–10 le vede pe toate, cele potrivite întâi). */
export function episoadePentru(varsta) {
  if (varsta == null) return [...EPISOADE];
  const potrivit = (e) => varsta >= e.varsta[0] && varsta <= e.varsta[1];
  return [...EPISOADE].sort((a, b) => Number(potrivit(b)) - Number(potrivit(a)));
}

/**
 * Cheia replicii (vorbitorul + textul exact): numele fișierului audio, `/audio/teatru/<cine>/<cheie>.mp3`, și al momentelor
 * literelor, `<cheie>.json`. O replică identică (de ex. „Zbâr-zum! Pe mâine!”) se înregistrează o singură dată.
 * Hash cyrb53 (sincron, la fel în browser și în Node).
 */
export function cheieReplica(cine, text) {
  const s = `${cine}|${String(text).normalize('NFC').replace(/\s+/g, ' ').trim()}`;
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, '0');
}
export const caleVoce = (cine, text) => `/audio/teatru/${cine}/${cheieReplica(cine, text)}`;
export const MANIFEST_VOCI = '/audio/teatru/voci.json';
