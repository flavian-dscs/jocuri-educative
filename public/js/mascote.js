// Mascotele sKOOLvers: Kooli e personajul aplicației; fiecare materie are personajul ei (albastru + galben).
// Imaginile: /img/mascote/<nume>-192.webp și -512.webp (fundal transparent).
export const MASCOTA = {
  matematica: 'cifo', romana: 'bipo', engleza: 'feni', franceza: 'feni', germana: 'feni', spaniola: 'feni', italiana: 'feni', stiinte: 'labo', istorie: 'clepsi', geografie: 'globi',
  muzica: 'noti', arte: 'penso', rutiera: 'semi', financiara: 'banu', ecologie: 'frunzi', sport: 'iepu', sah: 'poni', online: 'scutu',
  civica: 'bali', dezvoltare: 'inimi', siguranta: 'trusi', cultura: 'bufi', traditii: 'ursi', stiai: 'sclipi',
  // opționalele (curriculum/optionale)
  'aventuri-lumea-sunetelor': 'noti', 'educatie-nutritionala': 'labo', 'aventura-universului': 'labo', 'educatie-sanatate': 'trusi',
  'prevenirea-riscului-rutier': 'semi', 'comunicare-relationala': 'inimi', 'de-a-arhitectura': 'penso', 'design-thinking': 'bufi',
  'educatie-audiovizuala': 'scutu', 'ora-de-fotbal': 'iepu', minibaschet: 'iepu', minihandbal: 'iepu', 'viitorii-olimpioni': 'iepu',
};
export const NUME_MASCOTA = {
  kooli: 'Kooli', koolif: 'Kooli', cifo: 'Cifo', bipo: 'Bipo', feni: 'Feni', labo: 'Labo', clepsi: 'Clepsi', globi: 'Globi', noti: 'Noti', penso: 'Penso', semi: 'Semi',
  banu: 'Banu', frunzi: 'Frunzi', iepu: 'Iepu', poni: 'Poni', scutu: 'Scutu', bali: 'Bali', inimi: 'Inimi', trusi: 'Trusi', bufi: 'Bufi', ursi: 'Ursi', sclipi: 'Sclipi',
};
export const mascotaMaterie = (s) => MASCOTA[s] || 'kooli';
export const srcMascota = (nume, mare = false) => `/img/mascote/${nume}-${mare ? 512 : 192}.webp`;

// <img> cu mascota; mărimea vine din CSS (clasa „mascota”) sau din px.
export function imgMascota(nume, px, cls = '') {
  const i = document.createElement('img');
  i.src = srcMascota(nume, px > 120);
  i.alt = NUME_MASCOTA[nume] || '';
  i.className = `mascota ${cls}`.trim();
  i.draggable = false;
  i.decoding = 'async';
  if (px) { i.width = px; i.height = px; }
  return i;
}
export const imgMascotaMaterie = (s, px, cls) => imgMascota(mascotaMaterie(s), px, cls);
