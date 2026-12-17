// Comunicare în limba română, clasa pregătitoare: Dialog despre igienă (mâncăm sănătos, ne spălăm pe mâini; întrebăm „De ce?” și răspundem „Pentru că...”). Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-dialog-igiena', titlu: 'Dialog despre igienă: mâncăm sănătos, ne spălăm pe mâini', icon: '🧼', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-dialog-igiena'] };
export const CAPITOLE = ['Pornim', 'Mâinile', 'De ce?', 'Masa', 'Regula'];

const SPALAT = rand([['apa', '🚰', 'apă'], ['sap', '🧼', 'săpun'], ['pr', '🧻', 'prosop']], 140, { m: 80 });
const MANCARE = rand([['mar', '🍎'], ['mor', '🥕'], ['lap', '🥛'], ['bom', '🍬'], ['chip', '🍟']], 140, { m: 64 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi stăm de vorbă despre cum ne îngrijim: ne spălăm pe mâini și mâncăm sănătos.' },
  { c: 'C', poza: 'gandeste', t: 'Pot să vă întreb ceva? De ce trebuie să ne spălăm pe mâini?' },
  { c: 'B', poza: 'bucuros', t: 'Ce întrebare bună! Când vrem să aflăm motivul, întrebăm: De ce? Iar cine răspunde începe cu: Pentru că...', s: { obiecte: [{ k: 'dc', w: 'De ce?', box: true, m: 34, x: 200, y: 160, bg: '#dbeafe' }, { k: 'pc', w: 'Pentru că...', box: true, m: 34, x: 430, y: 160, bg: '#bbf7d0' }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne spălăm pe mâini pentru că pe ele se adună microbi pe care nu-i vedem. Folosim apă, săpun și prosop.', s: { obiecte: SPALAT } },
  { c: 'B', q: { text: 'Când ne spălăm pe mâini?', rostit: 'Când ne spălăm pe mâini?', var: ['înainte de masă', 'doar duminica', 'niciodată'], corect: 'înainte de masă', bine: 'Bravo! Înainte de masă, după toaletă și după joacă.', rau: 'Ne spălăm pe mâini înainte de masă, după toaletă și după joacă.' }, s: { obiecte: SPALAT } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu răspunzi la întrebarea mea. De ce ne spălăm pe dinți seara?', s: { obiecte: [{ k: 'dinti', e: '🪥', x: 312, y: 150, m: 110 }, { k: 'dc', w: 'De ce?', box: true, m: 30, x: 312, y: 280, bg: '#dbeafe' }] } },
  { c: 'C', poza: 'bucuros', t: 'Ne spălăm pe dinți pentru că vrem să avem dinți sănătoși și albi!', s: { obiecte: [{ k: 'dinti', e: '🪥', x: 312, y: 150, m: 110 }, { k: 'pc', w: 'Pentru că...', box: true, m: 30, x: 312, y: 280, bg: '#bbf7d0' }] } },
  { c: 'B', q: { text: 'Cu ce cuvinte începem răspunsul la întrebarea De ce?', rostit: 'Cu ce cuvinte începem răspunsul la întrebarea: de ce?', var: ['Pentru că...', 'Bună ziua...', 'Cine...'], corect: 'Pentru că...', bine: 'Corect! Răspundem cu: Pentru că...', rau: 'La De ce? răspundem cu: Pentru că...' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și la masă alegem mâncare sănătoasă: fructe, legume, lapte. Dulciurile și cartofii prăjiți, doar din când în când.', s: { obiecte: MANCARE } },
  { c: 'B', q: { text: 'Ce gustare sănătoasă alegi?', rostit: 'Ce gustare sănătoasă alegi?', var: ['🍎', '🍬', '🍟'], corect: '🍎', bine: 'Bravo! Mărul este o gustare sănătoasă.', rau: 'Mărul este cea mai sănătoasă gustare dintre ele.' }, s: { obiecte: MANCARE } },
  { c: 'B', q: { text: 'Colegul întreabă: De ce mănânci morcovi? Ce răspunzi?', rostit: 'Colegul întreabă: de ce mănânci morcovi? Ce răspunzi?', var: ['Pentru că sunt sănătoși.', 'Morcovi.', 'Nu vreau.'], corect: 'Pentru că sunt sănătoși.', bine: 'Corect! Ai răspuns cu propoziție întreagă și cu motiv.', rau: 'Răspundem cu motivul: Pentru că sunt sănătoși.' }, s: { obiecte: [{ k: 'mor', e: '🥕', x: 312, y: 150, m: 110 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ne spălăm pe mâini, mâncăm sănătos, iar când vrem să aflăm motivul întrebăm De ce?', s: { obiecte: [], card: { titlu: '⭐ Igiena și dialogul', randuri: ['Mâini curate înainte de masă.', 'Fructe și legume în fiecare zi.', 'De ce? → Pentru că...'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Gândește-te: ce ne ține sănătoși? La De ce? răspundem cu Pentru că.' });
  return [
    e('Ce folosim ca să ne spălăm pe mâini?', '🧼', ['🍬', '🧸']),
    e('Când ne spălăm pe mâini?', 'după joacă', ['niciodată', 'doar vara']),
    e('Ce e mai sănătos?', '🥕', ['🍬', '🍭']),
    e('Cum începe răspunsul la De ce?', 'Pentru că', ['Pentru cine', 'Unde']),
    e('De ce ne spălăm pe dinți?', 'Pentru că vrem dinți sănătoși.', ['Pentru că e seară.', 'Pentru că e frig.']),
    e('Ce întrebare pui ca să afli motivul?', 'De ce?', ['Cine?', 'Unde?']),
  ];
}
