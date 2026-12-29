// 🎲 Jocul grupei pe tot anul: câte un fișier pe fiecare temă anuală, cu cele 6 săptămâni ale ei (36 în total), câte 8
// întrebări pe zi. Se încarcă doar fișierul temei de care e nevoie. Folosit de public/js/centru/joc-grupa.js.
// Jocurile noi (ordonează povestea, sortează, continuă modelul, memorie) stau în jocuri-grupa-noi-<tema>.mjs.
export const TEME = {
  'cine-sunt': ['corpul-meu', 'familia', 'casa', 'hrana', 'hainele', 'cresc'],
  'cand-cum-de-ce': ['toamna', 'apa', 'iarna', 'primavara', 'cerul', 'vremea'],
  'pe-pamant': ['ferma', 'padurea', 'plantele', 'gazele', 'natura', 'animale-departe'],
  'cine-planifica': ['transport', 'la-gradinita', 'petrecerea', 'timpul', 'constructii', 'strada'],
  'ce-simtim': ['emotiile', 'bunatatea', 'povestile', 'muzica', 'culorile', 'teatrul'],
  'ce-vreau-sa-fiu': ['meserii', 'exploratori', 'oameni-munca', 'sportul', 'ce-vreau-sa-fiu', 'scoala'],
};
export const temaDe = (saptamana) => Object.keys(TEME).find((t) => TEME[t].includes(saptamana)) || null;

/**
 * Săptămâna cu titlul ei (din „Ideea zilei”), cele 5 zile de întrebări și jocurile noi:
 * `noi.zile[z]` = { ordoneaza, sorteaza, model } pentru fiecare zi, `noi.memorie` = perechile săptămânii,
 * `povesti` = poveștile săptămânii cu cartonașe (povesti-toate.mjs).
 */
export async function jocul(saptamana) {
  const tema = temaDe(saptamana);
  if (!tema) return {};
  const [{ JOCURI }, { NOI }, { saptamani }, povesti] = await Promise.all([import(`./jocuri-grupa-${tema}.mjs`), import(`./jocuri-grupa-noi-${tema}.mjs`), import('./ideea-zilei-toate.mjs'),
    import('./povesti-toate.mjs').then((m) => m.aleSaptamanii(saptamana)).catch(() => [])]);
  const s = (await saptamani()).find((x) => x.id === saptamana) || {};
  const n = NOI[saptamana];
  const noi = n ? { zile: n.ordoneaza.map((_, z) => ({ ordoneaza: n.ordoneaza[z], sorteaza: n.sorteaza[z], model: n.model[z] && { piese: n.model[z] } })), memorie: n.memorie } : null;
  // 📖 poveștile săptămânii care au cartonașe: runda „Povestea săptămânii” (educatoarea citește, grupa ordonează)
  return { titlu: s.titlu || saptamana, emoji: s.emoji || '🎲', zile: JOCURI[saptamana], noi, povesti: povesti.filter((p) => p.cartonase?.length) };
}
