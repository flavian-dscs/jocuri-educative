// Matematică și explorarea mediului, clasa a II-a: Bolile provocate de virusuri (răceala, gripa) – cum se transmit, cum ne ferim, cum ne îngrijim. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-boli-virusuri', titlu: 'Virusurile: cum ne ferim și cum ne îngrijim', icon: '🤧', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-boli-virusuri'] };
export const CAPITOLE = ['Pornim', 'Ce sunt virusurile', 'Cum ne ferim', 'Când suntem bolnavi', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, m: 22, x, y, bg });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre răceală și gripă: de unde vin și cum ne ferim de ele.' },
  { c: 'C', poza: 'gandeste', t: 'Iarna, jumătate din clasă tușește. De ce?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Răceala și gripa sunt boli provocate de virusuri. Virusurile sunt atât de mici încât nu le vedem nici cu lupa, doar cu un microscop foarte puternic.', s: { obiecte: [{ k: 'vi', e: '🦠', l: 'virusul', x: 200, y: 150, m: 100 }, { k: 'mi', e: '🔬', l: 'microscopul', x: 424, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Când un om bolnav strănută sau tușește, din gura și din nasul lui zboară picături mici, pline de virusuri. Ele ajung în aer, pe mâini și pe obiecte.', s: { obiecte: [{ k: 'st', e: '🤧', l: 'strănutul', x: 110, y: 150, m: 80 }, { k: 's1', w: '➜', x: 220, y: 150, m: 40 }, { k: 'ae', e: '💨', l: 'aer', x: 320, y: 150, m: 70 }, { k: 's2', w: '➜', x: 420, y: 150, m: 40 }, { k: 'mn', e: '🖐️', l: 'mâini, obiecte', x: 520, y: 150, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă atingem clanța pe care a strănutat cineva și apoi ne ducem mâna la ochi, la nas sau la gură, virusul poate intra în corpul nostru.', s: { obiecte: rand([['o1', '👀', 'ochi'], ['o2', '👃', 'nas'], ['o3', '👄', 'gură']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Cum trec virusurile de la un om la altul?', var: ['prin strănut și tuse', 'prin lumina soarelui', 'prin muzică'], corect: 'prin strănut și tuse', bine: 'Bravo! Picăturile din strănut și tuse duc virusurile mai departe.', rau: 'Virusurile trec prin picăturile din strănut și tuse și prin mâinile murdare.' } },
  { c: 'B', poza: 'arata', t: 'Cum ne dăm seama că suntem bolnavi? Ne curge nasul, tușim, ne doare gâtul și uneori avem febră, adică temperatura corpului crește.', s: { obiecte: rand([['b1', '🤧', 'nas care curge'], ['b2', '😷', 'tuse'], ['b3', '🤒', 'febră']], 150, { m: 80 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ne putem feri! Ne spălăm des pe mâini cu apă și săpun și nu ne atingem fața cu mâinile nespălate.', s: { obiecte: [{ k: 'sp', e: '🧼', l: 'mâini spălate', x: 200, y: 150, m: 100 }, { k: 'fa', e: '🙅', l: 'nu atingem fața', x: 424, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Când strănutăm sau tușim, o facem în cot sau într-un șervețel. Șervețelul folosit îl aruncăm imediat la coș, apoi ne spălăm pe mâini.', s: { obiecte: [et('co', 'în cot', 130, 150), et('se', '🧻 în șervețel', 312, 150), et('cs', '🗑️ la coș', 494, 150, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Unde strănutăm, dacă nu avem șervețel?', var: ['în cot', 'în palmă', 'spre colegi'], corect: 'în cot', bine: 'Corect! Cotul nu atinge clanțe și jucării, așa că virusurile nu se împrăștie.', rau: 'În palmă nu, pentru că apoi atingem totul cu ea. Strănutăm în cot.' } },
  { c: 'B', poza: 'arata', t: 'Aerisim des camera și clasa. Deschidem fereastra câteva minute, ca aerul plin de virusuri să iasă și să intre aer proaspăt.', s: { obiecte: [{ k: 'fe', e: '🪟', l: 'aerisim', x: 250, y: 150, m: 110 }, { k: 'vt', e: '💨', x: 410, y: 150, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Ne ajută și vaccinurile. Un vaccin învață corpul cum să lupte cu un anumit virus, înainte să ne îmbolnăvim.', s: { obiecte: [{ k: 'va', e: '💉', l: 'vaccinul', x: 250, y: 150, m: 90 }, { k: 'sc', e: '🛡️', l: 'corpul se apără', x: 410, y: 150, m: 90 }] } },
  { c: 'C', poza: 'bucuros', t: 'Deci strănut în cot, mă spăl pe mâini și aerisesc. Am înțeles!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Dacă totuși ne îmbolnăvim, stăm acasă, ca să nu-i îmbolnăvim pe colegi. Ne odihnim mult și bem multe lichide: apă, ceai, supă.', s: { obiecte: rand([['a1', '🛏️', 'odihnă'], ['a2', '🍵', 'ceai cald'], ['a3', '🍲', 'supă']], 150, { m: 84 }) } },
  { c: 'B', poza: 'arata', t: 'Un adult ne duce la medic. Medicamentele le luăm doar când ni le dă un adult, așa cum a spus medicul. Niciodată singuri!', s: { obiecte: [{ k: 'md', e: '🩺', l: 'medicul', x: 200, y: 140, m: 90 }, { k: 'pi', e: '💊', l: 'doar de la un adult', x: 424, y: 140, m: 90 }] } },
  { c: 'B', q: { text: 'Cine ne dă medicamentele?', var: ['un adult', 'un coleg', 'le luăm singuri'], corect: 'un adult', bine: 'Corect! Doar un adult, așa cum a spus medicul.', rau: 'Medicamentele ni le dă doar un adult, după sfatul medicului. Niciodată singuri.' } },
  { c: 'B', q: { text: 'Ce facem când avem febră și tușim?', var: ['stăm acasă', 'mergem la școală', 'alergăm afară'], corect: 'stăm acasă', bine: 'Bravo! Acasă ne odihnim și nu îi îmbolnăvim pe colegi.', rau: 'Când suntem bolnavi stăm acasă și ne odihnim, ca să nu-i îmbolnăvim pe alții.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ne spălăm pe mâini, strănutăm în cot și aerisim. Când suntem bolnavi, ne odihnim acasă, iar medicamentele le primim doar de la un adult.', s: { obiecte: [], card: { titlu: '⭐ Ne ferim de virusuri', randuri: ['Ne spălăm des pe mâini cu săpun.', 'Strănutăm în cot și aerisim camera.', 'Bolnavi: acasă, odihnă, medic.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Virusurile trec prin strănut, tuse și mâini murdare. Ne spălăm pe mâini, strănutăm în cot și aerisim.' });
  return [
    e('Ce provoacă răceala și gripa?', 'virusurile', ['soarele', 'apa curată']),
    e('Unde tușim, dacă nu avem șervețel?', 'în cot', ['în palmă', 'spre prieteni']),
    e('Ce facem cu șervețelul folosit?', 'îl aruncăm la coș', ['îl punem în bancă', 'îl dăm colegului']),
    e('De ce aerisim clasa?', 'să intre aer proaspăt', ['să se facă întuneric', 'să plece lumina']),
    e('Cine ne dă medicamente?', 'un adult', ['un coleg', 'le luăm singuri']),
    e('Ce facem când suntem bolnavi?', 'ne odihnim acasă', ['mergem la joacă', 'mâncăm înghețată']),
  ];
}
