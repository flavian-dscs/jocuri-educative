// Istorie, clasa a IV-a: Dacii în scrierile anticilor (Herodot, Strabon, Dio Cassius); daci și romani. Profesor: Clepsi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'istorie-dacii', titlu: 'Dacii: scrieri ale anticilor, Burebista și Decebal', icon: '🏰', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: '4-istorie-dacii', joc: '/games/quiz-arena/', programa: ['4-istorie-dacii-in-scrierile-anticilor', '4-istorie-daci-si-romani'] };
export const CAPITOLE = ['Pornim', 'Burebista', 'Decebal', 'Regula'];

const VIATA = rand([['grau', '🌾', 'agricultori'], ['oi', '🐑', 'păstori'], ['scut', '🛡️', 'războinici']], 110, { m: 84 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi, clepsidra care ține minte trecutul. Hai să călătorim cu peste două mii de ani în urmă!' },
  { c: 'C', poza: 'gandeste', t: 'Două mii de ani? Cine trăia atunci pe pământul nostru?' },
  { c: 'B', poza: 'arata', t: 'Pe aceste locuri trăiau dacii, strămoșii noștri. Erau agricultori, păstori și războinici curajoși.', s: { obiecte: VIATA } },
  { c: 'B', poza: 'arata', t: 'Dacii lucrau pământul, creșteau animale și făceau unelte din fier. Ei credeau în zeul Zalmoxis.', s: { creta: ['zeul dacilor: Zalmoxis'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Dar de unde știm toate acestea, dacă au trecut atâția ani?', s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Din scrierile anticilor! Herodot, un învățat grec, a scris despre geți, un neam al dacilor, că erau cei mai viteji și cei mai drepți dintre traci.', s: { obiecte: [{ k: 'h', e: '📜', l: 'Herodot', x: 312, y: 110, m: 100 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și alți scriitori antici, ca Strabon sau Dio Cassius, au povestit despre daci și despre războaiele lor cu romanii.', s: { obiecte: [{ k: 's1', e: '📜', l: 'Strabon', x: 200, y: 110, m: 90 }, { k: 's2', e: '📜', l: 'Dio Cassius', x: 424, y: 110, m: 90 }] } },
  { c: 'B', q: { text: 'De unde aflăm despre viața dacilor?', var: ['din scrierile anticilor', 'din ziare', 'de la televizor'], corect: 'din scrierile anticilor', bine: 'Corect! Învățații antici, ca Herodot, au scris despre daci.', rau: 'Aflăm din scrierile anticilor, de exemplu ale lui Herodot.' }, s: { obiecte: [{ k: 'h', e: '📜', x: 312, y: 120, m: 110 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul mare rege al dacilor a fost Burebista. El i-a unit pe toți dacii într-un regat mare și puternic.', s: { creta: [], obiecte: [{ k: 'b', e: '👑', l: 'Burebista', x: 312, y: 110, m: 100 }] } },
  { c: 'B', q: { text: 'Cine i-a unit primul pe daci într-un regat mare?', var: ['Burebista', 'Decebal', 'Traian'], corect: 'Burebista', bine: 'Corect! Burebista a fost primul mare rege al dacilor.', rau: 'Primul care i-a unit pe daci a fost regele Burebista.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Mai târziu, regele Decebal a luptat cu mult curaj împotriva romanilor, conduși de împăratul Traian.', s: { obiecte: [{ k: 'd', e: '👑', l: 'Decebal', x: 150, y: 110, m: 96 }, { k: 'sabii', e: '⚔️', x: 312, y: 110, m: 70 }, { k: 't', e: '🏛️', l: 'Traian (Roma)', x: 474, y: 110, m: 96 }] } },
  { c: 'B', poza: 'arata', t: 'Capitala dacilor era Sarmizegetusa, o cetate în munții Orăștiei.', s: { obiecte: [{ k: 'cetate', e: '🏰', l: 'Sarmizegetusa', x: 312, y: 110, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și cine a câștigat lupta?' },
  { c: 'B', poza: 'arata', t: 'După două războaie grele, romanii au cucerit o parte din Dacia, în anul o sută șase. Din amestecul dacilor cu romanii s-a născut, mai târziu, poporul român.', s: { creta: ['anul 106: Dacia cucerită', 'daci + romani = români'], cretaY: 220 } },
  { c: 'B', q: { text: 'Care era capitala dacilor?', var: ['Sarmizegetusa', 'București', 'Roma'], corect: 'Sarmizegetusa', bine: 'Bravo! Sarmizegetusa era capitala dacilor.', rau: 'Capitala dacilor era Sarmizegetusa, în munții Orăștiei.' } },
  { c: 'B', q: { text: 'Cu cine a luptat Decebal?', var: ['cu romanii', 'cu dacii', 'cu grecii'], corect: 'cu romanii', bine: 'Exact! Decebal a luptat cu romanii lui Traian.', rau: 'Decebal a luptat cu romanii, conduși de Traian.' }, s: { creta: [], obiecte: [{ k: 'd', e: '👑', l: 'Decebal', x: 312, y: 110, m: 96 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: dacii sunt strămoșii noștri, alături de romani.', s: { obiecte: [], card: { titlu: '⭐ Dacii', randuri: ['Strămoșii noștri. Zeul lor: Zalmoxis', 'Burebista – a unit dacii', 'Decebal – a luptat cu romanii lui Traian'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Burebista a unit dacii; Decebal a luptat cu Traian; capitala: Sarmizegetusa; zeul: Zalmoxis.' });
  return [
    e('Primul mare rege al dacilor:', 'Burebista', ['Decebal', 'Traian']),
    e('Regele dac care a luptat cu Traian:', 'Decebal', ['Burebista', 'Zalmoxis']),
    e('Capitala Daciei:', 'Sarmizegetusa', ['Roma', 'Alba Iulia']),
    e('Împăratul roman care a cucerit Dacia:', 'Traian', ['Decebal', 'Burebista']),
    e('Zeul dacilor:', 'Zalmoxis', ['Traian', 'Jupiter']),
    e('În ce an au cucerit romanii Dacia?', '106', ['1600', '1918']),
  ];
}
