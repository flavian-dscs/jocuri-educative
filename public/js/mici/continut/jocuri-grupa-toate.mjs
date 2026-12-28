// 🎲 Jocul grupei pe tot anul: câte un fișier pe fiecare temă anuală, cu cele 6 săptămâni ale ei (36 în total), câte 8
// întrebări pe zi. Se încarcă doar fișierul temei de care e nevoie. Folosit de public/js/centru/joc-grupa.js.
export const TEME = {
  'cine-sunt': ['corpul-meu', 'familia', 'casa', 'hrana', 'hainele', 'cresc'],
  'cand-cum-de-ce': ['toamna', 'apa', 'iarna', 'primavara', 'cerul', 'vremea'],
  'pe-pamant': ['ferma', 'padurea', 'plantele', 'gazele', 'natura', 'animale-departe'],
  'cine-planifica': ['transport', 'la-gradinita', 'petrecerea', 'timpul', 'constructii', 'strada'],
  'ce-simtim': ['emotiile', 'bunatatea', 'povestile', 'muzica', 'culorile', 'teatrul'],
  'ce-vreau-sa-fiu': ['meserii', 'exploratori', 'oameni-munca', 'sportul', 'ce-vreau-sa-fiu', 'scoala'],
};
export const temaDe = (saptamana) => Object.keys(TEME).find((t) => TEME[t].includes(saptamana)) || null;

/** Săptămâna cu titlul ei (din „Ideea zilei”) și cele 5 zile de întrebări. */
export async function jocul(saptamana) {
  const tema = temaDe(saptamana);
  if (!tema) return {};
  const [{ JOCURI }, { saptamani }] = await Promise.all([import(`./jocuri-grupa-${tema}.mjs`), import('./ideea-zilei-toate.mjs')]);
  const s = (await saptamani()).find((x) => x.id === saptamana) || {};
  return { titlu: s.titlu || saptamana, emoji: s.emoji || '🎲', zile: JOCURI[saptamana] };
}
