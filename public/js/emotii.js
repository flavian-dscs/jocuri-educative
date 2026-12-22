// Emoțiile animate ale personajelor (Kooli și mascotele materiilor): 7 stări, fiecare un WebP animat
// în /img/mascote/emotii/<personaj>-<stare>.webp. Ce fișiere există scrie în emotii.json (ca să nu cerem
// fișiere care lipsesc); unde lipsește o stare, rămâne imaginea obișnuită a personajului.
import { srcMascota, imgMascota } from './mascote.js';

export const STARI = {
  salut: 'Bună! (salută și țopăie)',
  ganditor: 'Gânditor (mâna la bărbie)',
  fericit: 'Fericit (sare cu brațele sus)',
  curios: 'Întrebător (capul înclinat, palma deschisă)',
  bravo: 'Bravo! (aplaudă, degetul mare)',
  trist: 'Trist (umerii căzuți)',
  doarme: 'Doarme (Zzz)',
};

// pozițiile din lecțiile animate → starea animată
export const DIN_POZA = { saluta: 'salut', gandeste: 'ganditor', bucuros: 'bravo', intreaba: 'curios', fericit: 'fericit' }; // „trist” nu vine din poze: doar la răspunsul greșit din lecție

let lista = null;
let gata = {};
/** Încarcă o dată lista stărilor existente: { kooli: ['salut', …], … }. */
export function incarcaEmotii() {
  lista ??= fetch('/img/mascote/emotii/emotii.json')
    .then((r) => (r.ok ? r.json() : {}))
    .catch(() => ({}))
    .then((l) => (gata = l && typeof l === 'object' ? l : {}));
  return lista;
}
incarcaEmotii();

// Kooli are două variante, după vocea aleasă de copil: băiat (kooli) și fată (koolif)
export const kooliDupaVoce = (voce) => (voce === 'F' ? 'koolif' : 'kooli');

// colegul din lecții: Dede la băieți, Ailra la fete (ei au doar stări animate, nu și o imagine fixă)
export const colegul = (gen) => (gen === 'F' ? 'ailra' : 'dede');

// pe „economisire date” sau pe o conexiune lentă (2G, 3G): doar poza în repaus (câțiva KB), fără animații (sute de KB,
// care pe 3G ar sosi abia după ce salutul scurt s-a terminat)
const LENT = (() => {
  try {
    const c = navigator.connection;
    return !!c && (c.saveData || /(^|-)[23]g$/.test(c.effectiveType || ''));
  } catch {
    return false;
  }
})();

export const areEmotie = (nume, stare) => !!gata[nume]?.includes(stare) && !(LENT && stare !== 'repaus');
export const srcEmotie = (nume, stare) => `/img/mascote/emotii/${nume}-${stare}.webp`;

/**
 * Pune pe <img> starea cerută (sau imaginea obișnuită, dacă starea lipsește ori e null).
 * Întoarce true dacă s-a pus o animație.
 */
export function puneEmotie(img, nume, stare, mare = true) {
  if (!img) return false;
  const anim = !!stare && stare !== 'repaus' && areEmotie(nume, stare);
  // fără animație: poza „în repaus” (aceeași încadrare ca animațiile), altfel poza obișnuită
  const src = anim ? srcEmotie(nume, stare) : areEmotie(nume, 'repaus') ? srcEmotie(nume, 'repaus') : srcMascota(nume, mare);
  if (!img.src.endsWith(src)) img.src = src;
  img.classList.toggle('emotie', anim);
  return anim;
}

/**
 * Încarcă din timp stările unui personaj (ca schimbarea să fie instantă în lecție): întâi repausul și salutul,
 * apoi celelalte pe rând, una după alta, ca să nu ocupe toată conexiunea la începutul lecției.
 */
export async function preincarca(nume) {
  const l = await incarcaEmotii();
  const toate = (l?.[nume] || []).filter((s) => areEmotie(nume, s));
  const intai = toate.filter((s) => s === 'repaus' || s === 'salut');
  const apoi = toate.filter((s) => !intai.includes(s));
  const una = (s) =>
    new Promise((ok) => {
      const i = new Image();
      i.onload = i.onerror = ok;
      i.src = srcEmotie(nume, s);
    });
  await Promise.all(intai.map(una));
  for (const s of apoi) await una(s);
}

/**
 * <img> cu personajul în starea cerută: întâi imaginea obișnuită, apoi animația, când știm că există.
 * Cu `apoi` (ms), animația se oprește după atâta timp și rămâne imaginea obișnuită (de ex. un salut scurt).
 */
export function imgEmotie(nume, stare, px, { apoi = 0, cls = '' } = {}) {
  return arataEmotie(imgMascota(nume, px, cls), nume, stare, { apoi, mare: px > 120 });
}

/** Pune starea pe un <img> deja făcut (când lista e gata); cu `apoi`, revine la imaginea obișnuită. */
export function arataEmotie(img, nume, stare, { apoi = 0, mare = true } = {}) {
  incarcaEmotii().then(() => {
    const fix = img.src; // poza de dinainte: la final revine exact la ea
    if (!puneEmotie(img, nume, stare, mare) || !apoi) return;
    setTimeout(() => {
      if (!img.src.includes(`-${stare}.webp`)) return;
      img.src = fix;
      img.classList.remove('emotie');
    }, apoi);
  });
  return img;
}
