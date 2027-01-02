// 🏝️ Kooliland: culorile zonelor, lecțiile „Cum se joacă?” și tot ce spune Kooli (o singură sursă: le arată acasa.mjs
// și clasa.mjs, le colectează scripts/voci-texte.mjs, colecția „kooliland”, ca să poată fi înregistrate).
// Regula vocii: Kooli spune doar propoziții înregistrate, niciodată cu vocea dispozitivului. De aceea, ce se aude e
// mereu o propoziție fixă („vorbit”), iar în bulă scrie mai pe larg, cu culoarea zonei și numărul rândului („bula”).
// Până se înregistrează, propozițiile noi apar doar în bulă, fără voce.

/**
 * Zonele: culoarea și modelul (ca să se deosebească și fără culori: copiii care nu văd bine culorile, „Contrast mare”).
 * Numele se folosesc în bulă: „zona galbenă” („în afara zonei galbene”: gen); în legendă: „galbenă, cu buline”.
 */
export const ZONE = [
  { nume: 'galbenă', gen: 'galbene', model: 'cu buline', fundal: '#fde68a', tare: '#b45309' },
  { nume: 'albastră', gen: 'albastre', model: 'cu dungi', fundal: '#bfdbfe', tare: '#1d4ed8' },
  { nume: 'verde', gen: 'verzi', model: 'cu pătrățele', fundal: '#bbf7d0', tare: '#15803d' },
  { nume: 'roz', gen: 'roz', model: 'fără model', fundal: '#fbcfe8', tare: '#be185d' },
  { nume: 'portocalie', gen: 'portocalii', model: 'cu linii', fundal: '#fed7aa', tare: '#c2410c' },
  { nume: 'mov', gen: 'mov', model: 'cu gărduț', fundal: '#ddd6fe', tare: '#6d28d9' },
  { nume: 'turcoaz', gen: 'turcoaz', model: 'cu cerculețe', fundal: '#99f6e4', tare: '#0f766e' },
  { nume: 'nisipie', gen: 'nisipii', model: 'cu carouri', fundal: '#e7d8c0', tare: '#78552b' },
];
export const numeZona = (k) => `zona ${ZONE[k]?.nume || k + 1}`;

export const VORBE = {
  meniuPrima: 'Bun venit în Kooliland! Hai să alegem o insulă.',
  meniu: 'Pe ce insulă mergem azi?',
  start: 'Hai să găsim locurile lui Kooli! Atinge o căsuță o dată pentru ✕ și încă o dată pentru Kooli.',
  continua: 'Te-am așteptat! Continuăm tabla de unde ai rămas.',
  pastrez: 'Păstrez tabla ta. O continuăm când vrei!',
  rezolvat: 'Gata! Toți Kooli și-au găsit locul pe insulă! Bravo!',
  rezultat: 'Bravo! Ai gândit ca un adevărat detectiv. Mai facem o insulă?',
  lectiiGata: 'Gata, acum știi regulile din Kooliland!',
  bun: ['Bravo, aici poate sta Kooli!', 'Foarte bine!', 'Super, se potrivește!'],
  inapoi: 'Am dat înapoi o mutare.',
  nimicInapoi: 'Nu mai am ce da înapoi.',
  // regulile încălcate (roșu pe tablă)
  rand: 'Pe rândul ăsta sunt doi Kooli. Pe fiecare rând stă un singur Kooli.',
  coloana: 'Pe coloana asta sunt doi Kooli. Pe fiecare coloană stă un singur Kooli.',
  zona: 'În zona asta sunt doi Kooli. În fiecare zonă stă un singur Kooli.',
  atinge: 'Doi Kooli se ating! Kooli nu stau lipiți, nici măcar pe colț.',
  scoate: 'Apasă pe săgeata înapoi sau atinge Kooli ca să-l scoți.',
  // ajutorul (ce se aude; în bulă scrie mai pe larg)
  ultimulZona: 'În zona luminată a rămas un singur loc liber. Acolo stă Kooli!',
  ultimulRand: 'Pe rândul luminat a rămas un singur loc liber. Acolo stă Kooli!',
  ultimulColoana: 'Pe coloana luminată a rămas un singur loc liber. Acolo stă Kooli!',
  blocate: 'Celelalte căsuțe sunt blocate de un Kooli.',
  zonaPeRand: 'Zona luminată are loc doar pe un singur rând. Deci pe rândul acela nu mai poate sta altcineva. Pune ✕ pe căsuțele arătate.',
  zonaPeColoana: 'Zona luminată are loc doar pe o singură coloană. Deci pe coloana aceea nu mai poate sta altcineva. Pune ✕ pe căsuțele arătate.',
  randInZona: 'Rândul luminat are locuri libere doar într-o zonă. Deci Kooli din zona aceea stă pe rândul acesta. Pune ✕ în restul zonei.',
  coloanaInZona: 'Coloana luminată are locuri libere doar într-o zonă. Deci Kooli din zona aceea stă pe coloana aceasta. Pune ✕ în restul zonei.',
  arBloca: 'Dacă Kooli ar sta în căsuța arătată, ar bloca toate locurile libere din zona luminată. Deci acolo pune ✕.',
  zonePeRanduri: 'Zonele luminate au loc doar pe tot atâtea rânduri. Pe rândurile acelea nu mai e loc pentru alte zone. Pune ✕ pe căsuțele arătate.',
  zonePeColoane: 'Zonele luminate au loc doar pe tot atâtea coloane. Pe coloanele acelea nu mai e loc pentru alte zone. Pune ✕ pe căsuțele arătate.',
  randuriInZone: 'Rândurile luminate au locuri libere doar în tot atâtea zone. Deci Kooli din zonele acelea stau pe rândurile acestea. Pune ✕ în restul zonelor.',
  coloaneInZone: 'Coloanele luminate au locuri libere doar în tot atâtea zone. Deci Kooli din zonele acelea stau pe coloanele acestea. Pune ✕ în restul zonelor.',
  gresit: 'Kooli de aici nu e la locul lui. Mai gândește-te o dată și scoate-l de acolo.',
  xGresit: 'Aici ai pus ✕ prea repede. Uită-te încă o dată la căsuța arătată.',
  arata: 'Îți arăt eu un loc unde stă Kooli.',
  fa: 'Am făcut eu pasul. Acum e rândul tău!',
  // lecțiile
  lectieBine: 'Corect! Bravo!',
  lectieGresit: 'Nu chiar. Mai uită-te o dată și încearcă iar!',
  nuLanga: 'Căsuța asta nu e lângă Kooli. Caută căsuțele care îl ating.',
  atingeArata: 'Atinge căsuța arătată.',
  jurGata: 'Foarte bine! Acum niciun alt Kooli nu îl poate atinge.',
  ciclulX: 'Uite ✕: aici nu stă Kooli. Mai atinge o dată!',
};

const lista = (v) => (v.length <= 1 ? String(v[0] ?? '') : `${v.slice(0, -1).join(', ')} și ${v[v.length - 1]}`);
const felNume = { rand: ['rândul', 'rândurile'], coloana: ['coloana', 'coloanele'] };

/** Ce spune Kooli când un Kooli pus încalcă o regulă: { bula, vorbit }. */
export function motivIncalcare(m) {
  const t = VORBE[m?.tip] || VORBE.atinge;
  return { bula: `${t} ${VORBE.scoate}`, vorbit: t };
}

/**
 * Explicația unui pas de ajutor (din reguli.ajutor): { bula, vorbit }. `blocate` = câte căsuțe din unitate sunt
 * blocate de la sine (lângă un Kooli sau pe rândul, coloana, zona lui), ca să spună de ce a rămas un singur loc.
 */
export function explica(p, { blocate = 0 } = {}) {
  if (!p) return { bula: VORBE.arata, vorbit: VORBE.arata };
  const u = p.unitati || [];
  const de = (fel) => u.filter((x) => x.fel === fel).map((x) => x.k);
  const z = de('zona').map(numeZona);
  const r = de('rand').map((k) => k + 1);
  const c = de('coloana').map((k) => k + 1);
  switch (p.tip) {
    case 'incalca': return motivIncalcare(p.motiv);
    case 'gresit': return { bula: VORBE.gresit, vorbit: VORBE.gresit };
    case 'xGresit': return { bula: VORBE.xGresit, vorbit: VORBE.xGresit };
    case 'gata': return { bula: VORBE.rezolvat, vorbit: VORBE.rezolvat };
    default: break;
  }
  const bl = blocate ? ` ${VORBE.blocate}` : '';
  switch (p.tehnica) {
    case 'ultimul': {
      const f = u[0]?.fel;
      const unde = f === 'zona' ? `În ${z[0]}` : f === 'rand' ? `Pe rândul ${r[0]}` : `Pe coloana ${c[0]}`;
      const v = f === 'zona' ? VORBE.ultimulZona : f === 'rand' ? VORBE.ultimulRand : VORBE.ultimulColoana;
      return { bula: `${unde} a rămas un singur loc liber. Acolo stă Kooli!${bl}`, vorbit: `${v}${bl}` };
    }
    case 'zonaPeRand': {
      const peRand = !!r.length;
      const k = peRand ? `rândul ${r[0]}` : `coloana ${c[0]}`;
      return {
        bula: `${cuMajuscula(z[0])} are loc doar pe ${k}, deci pe ${k} nu mai poate sta altcineva în afara zonei ${ZONE[de('zona')[0]]?.gen}. Pune ✕ pe căsuțele arătate.`,
        vorbit: peRand ? VORBE.zonaPeRand : VORBE.zonaPeColoana,
      };
    }
    case 'randInZona': {
      const peRand = !!r.length;
      const k = peRand ? `rândul ${r[0]}` : `coloana ${c[0]}`;
      return {
        bula: `${cuMajuscula(k)} are locuri libere doar în ${z[0]}. Deci Kooli din ${z[0]} stă pe ${k}: în restul zonei pune ✕.`,
        vorbit: peRand ? VORBE.randInZona : VORBE.coloanaInZona,
      };
    }
    case 'arBloca': {
      const f = u[0]?.fel;
      const unde = f === 'zona' ? z[0] : f === 'rand' ? `rândul ${r[0]}` : `coloana ${c[0]}`;
      const multe = (p.celule || []).length > 1;
      return {
        bula: `Dacă Kooli ar sta ${multe ? 'într-una din căsuțele arătate' : 'în căsuța arătată'}, ar bloca toate locurile libere din ${unde}. Deci ${multe ? 'acolo' : 'aici'} pune ✕.`,
        vorbit: VORBE.arBloca,
      };
    }
    case 'zonePeRanduri': {
      const peRand = !!r.length;
      const v = peRand ? r : c;
      const multe = felNume[peRand ? 'rand' : 'coloana'][1];
      return {
        bula: `Zonele ${lista(de('zona').map((k) => ZONE[k]?.nume))} au loc doar pe ${multe} ${lista(v)}. ${z.length} zone pentru ${v.length} ${multe}: pe ${multe} acestea nu mai e loc pentru alte zone. Pune ✕ pe căsuțele arătate.`,
        vorbit: peRand ? VORBE.zonePeRanduri : VORBE.zonePeColoane,
      };
    }
    case 'randuriInZone': {
      const peRand = !!r.length;
      const v = peRand ? r : c;
      const multe = felNume[peRand ? 'rand' : 'coloana'][1];
      return {
        bula: `${cuMajuscula(multe)} ${lista(v)} au locuri libere doar în zonele ${lista(de('zona').map((k) => ZONE[k]?.nume))}. Deci Kooli din aceste zone stau pe ${multe} ${lista(v)}: în restul zonelor pune ✕.`,
        vorbit: peRand ? VORBE.randuriInZone : VORBE.coloaneInZone,
      };
    }
    default:
      return { bula: VORBE.arata, vorbit: VORBE.arata };
  }
}
const cuMajuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);

// ---------------------------------------------------------------- 📜 „Cum se joacă?”: câte o lecție pentru fiecare regulă
// Fiecare pas: t (ce spune Kooli), o tablă mică (z: zonele, cel: ce e pus deja: '.' goală, 'x' ✕, 'k' Kooli) și o
// sarcină: 'atinge' (atinge căsuța bună; bun = căsuța), 'jur' (pune ✕ în toate căsuțele din jurul lui Kooli),
// 'ciclu' (pune Kooli în căsuța arătată, atingând-o de două ori), 'rezolva' (rezolvă toată tabla, cu ajutorul lui Kooli).
// lum: ce se luminează ({ fel, k }). Tabla lecțiilor: o insulă de 4 × 4 cu o singură soluție (căsuțele 1, 7, 8, 14).
export const LECTIE_TABLA = { z: '0000102310231023', s: '1302' };
const Z = LECTIE_TABLA.z;
export const LECTII = [
  {
    t: 'Bun venit în Kooliland! Insula e împărțită în zone colorate. Fiecare zonă are și un model, ca să le deosebești ușor.',
    tabla: { z: Z, cel: '................' },
  },
  {
    t: 'Prima regulă: pe fiecare rând stă un singur Kooli. Pe rândul luminat, trei căsuțe au deja ✕.',
    tabla: { z: Z, cel: 'x.xx............', lum: [{ fel: 'rand', k: 0 }] },
    sarcina: { tip: 'atinge', q: 'Atinge căsuța unde stă Kooli pe rândul luminat.', bun: 1 },
  },
  {
    t: 'A doua regulă: pe fiecare coloană stă un singur Kooli.',
    tabla: { z: Z, cel: 'x...x.......x...', lum: [{ fel: 'coloana', k: 0 }] },
    sarcina: { tip: 'atinge', q: 'Atinge căsuța unde stă Kooli pe coloana luminată.', bun: 8 },
  },
  {
    t: 'A treia regulă: în fiecare zonă stă un singur Kooli.',
    tabla: { z: Z, cel: '......x...x.....', lum: [{ fel: 'zona', k: 2 }] },
    sarcina: { tip: 'atinge', q: 'Atinge căsuța unde stă Kooli în zona luminată.', bun: 14 },
  },
  {
    t: 'A patra regulă: doi Kooli nu se ating niciodată, nici măcar pe colț. Căsuțele din jurul lui Kooli rămân goale.',
    tabla: { z: Z, cel: '.......k........' },
    sarcina: { tip: 'jur', q: 'Pune ✕ în toate căsuțele din jurul lui Kooli.', kooli: 7 },
  },
  {
    t: 'Așa pui semnele: atingi o căsuță o dată și apare ✕ (aici nu stă Kooli). O mai atingi o dată și apare Kooli. A treia oară, căsuța se golește.',
    tabla: { z: Z, cel: '................' },
    sarcina: { tip: 'ciclu', q: 'Pune Kooli în căsuța arătată: atinge-o de două ori.', tinta: 14 },
  },
  {
    t: 'Dacă te încurci, apasă „💡 Ajutor cu Kooli”: îți arăt pasul următor și de ce. Dacă un Kooli încalcă o regulă, se face roșu, iar cu „↶” dai înapoi.',
  },
  {
    t: 'Acum rezolvăm împreună o insulă întreagă. Pune câte un Kooli pe fiecare rând, pe fiecare coloană și în fiecare zonă!',
    tabla: { z: Z, cel: '................' },
    sarcina: { tip: 'rezolva', q: 'Rezolvă insula. Apasă „💡 Ajutor cu Kooli” dacă vrei un pas.' },
  },
];

/** Toate propozițiile fixe pe care le poate spune Kooli (pentru înregistrare). */
export function texteDeInregistrat() {
  const out = new Set();
  const adauga = (t) => t && out.add(t);
  for (const [k, v] of Object.entries(VORBE)) (Array.isArray(v) ? v : [v]).forEach(adauga);
  for (const p of LECTII) {
    adauga(p.t);
    adauga(p.sarcina?.q);
  }
  for (const v of [VORBE.ultimulZona, VORBE.ultimulRand, VORBE.ultimulColoana]) adauga(`${v} ${VORBE.blocate}`);
  return [...out];
}
