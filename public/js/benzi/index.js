// ⚡ Kooli Fulger: benzile desenate cu Kooli super-erou. Câte un volum pentru fiecare clasă, cu câte 10 episoade.
// Episoadele apar pe rând, câte unul pe săptămână (lunea), la toate clasele deodată. Ultimul episod al fiecărui
// volum se termină cu „Va urma…”. Fișierele volumelor (v1.js … v5.js) se încarcă doar când e nevoie.
//
// Formatul unui episod: { id, nr, titlu, icon, panouri: [panou | { grila: [panou, …] }, …], final?: 'va-urma' }
// Un panou: { loc, actori: [actor, …], efect?, sunet?, caseta?, baloane?: [{ a: indexActor, t, fel?: 'gand'|'striga' }], text }
// Un actor: { p: 'kooli'|'bombanel'|'zum'|<mascotă>, e: emoția, x, y, m, a?: mișcarea, erou?, oglinda? } sau { em: '👧', x, y, m, a? }
// x = mijlocul (% din lățime), y = unde stau picioarele (% din înălțime), m = înălțimea (% din înălțimea scenei).

export const VOLUME = [
  { nr: 1, clasa: 0, f: 'v1', titlu: 'Scânteia lui Kooli', desc: 'Kooli primește puterea fulgerului și îl cunoaște pe norul Bombănel.' },
  { nr: 2, clasa: 1, f: 'v2', titlu: 'Hoțul de culori', desc: 'Cineva a furat culorile orașului. Kooli Fulger pornește pe urmele lui.' },
  { nr: 3, clasa: 2, f: 'v3', titlu: 'Ceasul care a stat pe loc', desc: 'Timpul se oprește în Orașul Isteț. Doar Kooli se mai poate mișca.' },
  { nr: 4, clasa: 3, f: 'v4', titlu: 'Furtuna de litere', desc: 'Literele zboară din cărți, iar orașul uită să citească.' },
  { nr: 5, clasa: 4, f: 'v5', titlu: 'Orașul din nori', desc: 'Kooli și Zum călătoresc în cetatea scânteilor, deasupra furtunii.' },
];
export const EPISOADE = 10;
/** Luni, ziua în care apare primul episod din fiecare volum; apoi câte unul în fiecare luni. */
export const START = '2026-12-21';

const ZI = 864e5;
const inceput = () => new Date(`${START}T00:00:00`);
/** Câte episoade sunt deschise azi (cel puțin unul, cel mult 10). */
export function episoadeDeschise(azi = new Date()) {
  const zile = Math.floor((azi - inceput()) / ZI);
  return Math.max(1, Math.min(EPISOADE, Math.floor(zile / 7) + 1));
}
/** Data la care apare episodul nr (1–10). */
export const dataEpisod = (nr) => new Date(inceput().getTime() + (nr - 1) * 7 * ZI);
export const dataScurta = (d) => d.toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' });

const cache = new Map();
/** Volumul cu episoadele lui; null dacă nu e încă gata. */
export async function volum(nr) {
  const v = VOLUME.find((x) => x.nr === nr);
  if (!v) return null;
  if (!cache.has(nr)) cache.set(nr, import(`./${v.f}.js`).then((m) => ({ ...v, episoade: m.default })).catch(() => null));
  return cache.get(nr);
}
/** Volumul clasei (CP = 0 → volumul 1). */
export const volumClasa = (clasa) => VOLUME[Math.max(0, Math.min(4, Number(clasa) || 0))];
