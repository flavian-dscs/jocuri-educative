// Matematică și explorarea mediului, clasa I: Forme de energie: lumina, căldura, electricitatea; transformări simple și reguli de siguranță. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-forme-energie', titlu: 'Forme de energie: lumina, căldura, electricitatea', icon: '⚡', clasa: 1, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-matematica-forme-energie'] };
export const CAPITOLE = ['Pornim', 'Lumina', 'Căldura', 'Electricitatea', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre energie. Energia face lucrurile să lumineze, să încălzească și să se miște.' },
  { c: 'C', poza: 'gandeste', t: 'Și eu am energie când alerg?' },
  { c: 'B', poza: 'arata', t: 'Da! Tu iei energie din mâncare. Azi cunoaștem trei forme de energie: lumina, căldura și electricitatea.', s: { obiecte: rand([['f1', '💡', 'lumina'], ['f2', '🔥', 'căldura'], ['f3', '⚡', 'electricitatea']], 150, { m: 100 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Lumina ne ajută să vedem. Ea vine de la Soare, dar și de la bec, de la lanternă, de la lumânare sau de la foc.', s: { obiecte: rand([['l1', '☀️', 'Soarele'], ['l2', '💡', 'becul'], ['l3', '🔦', 'lanterna'], ['l4', '🕯️', 'lumânarea']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce ne dă lumină seara, în cameră?', var: ['becul', 'perna', 'dulapul'], corect: 'becul', bine: 'Bravo! Becul aprins ne luminează camera.', rau: 'Perna și dulapul nu luminează. Becul dă lumină.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Căldura ne încălzește și ne ajută să gătim. Ea vine de la Soare, de la foc, de la sobă sau de la calorifer.', s: { obiecte: rand([['c1', '☀️', 'Soarele'], ['c2', '🔥', 'focul'], ['c3', '🍲', 'gătim'], ['c4', '🧤', 'ne încălzim']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Atenție! Aragazul aprins, fierul de călcat și focul pot arde pielea. Nu le atingem și nu ne jucăm cu chibriturile.', s: { obiecte: [{ k: 'p1', e: '🔥', x: 200, y: 150, m: 80 }, { k: 'x1', e: '🚫', x: 200, y: 150, m: 120 }, { k: 'p2', e: '🙋', l: 'chemăm un adult', x: 424, y: 150, m: 80 }] } },
  { c: 'B', q: { text: 'Ce nu atingem niciodată?', var: ['aragazul aprins', 'perna', 'mingea'], corect: 'aragazul aprins', bine: 'Corect! Aragazul aprins ne poate arde.', rau: 'Aragazul aprins este fierbinte: nu îl atingem.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Electricitatea vine prin fire, până la prize. Aparatele o transformă: becul în lumină, cuptorul în căldură, ventilatorul în mișcare, radioul în sunet.', s: { obiecte: rand([['e1', '💡', 'lumină'], ['e2', '♨️', 'căldură'], ['e3', '🌀', 'mișcare'], ['e4', '📻', 'sunet']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'În ce transformă becul electricitatea?', var: ['în lumină', 'în apă', 'în vânt'], corect: 'în lumină', bine: 'Bravo! Becul face din electricitate lumină.', rau: 'Becul transformă electricitatea în lumină.' } },
  { c: 'B', poza: 'arata', t: 'În natură, fulgerul este tot electricitate, foarte puternică. Când tună și fulgeră, stăm în casă, nu ne adăpostim sub copaci.', s: { obiecte: [{ k: 'ful', e: '🌩️', l: 'fulgerul', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Electricitatea poate fi periculoasă. Nu băgăm nimic în priză, nu atingem aparatele cu mâinile ude și nu tragem de cablu.', s: { obiecte: [{ k: 'p', e: '🔌', x: 160, y: 140, m: 80 }, { k: 'x1', e: '🚫', x: 160, y: 140, m: 110 }, { k: 'u', e: '💧', x: 312, y: 140, m: 70 }, { k: 'x2', e: '🚫', x: 312, y: 140, m: 110 }, { k: 'k', e: '🧶', x: 464, y: 140, m: 70 }, { k: 'x3', e: '🚫', x: 464, y: 140, m: 110 }] } },
  { c: 'B', q: { text: 'Cum atingem un aparat electric?', var: ['cu mâinile uscate', 'cu mâinile ude'], corect: 'cu mâinile uscate', bine: 'Corect! Apa și electricitatea sunt periculoase împreună.', rau: 'Mâinile ude și electricitatea sunt un pericol. Le ștergem întâi.' } },
  { c: 'C', poza: 'bucuros', t: 'Și sting lumina când ies din cameră, ca să nu risipim energia!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: lumina, căldura și electricitatea sunt forme de energie. Le folosim cu grijă!', s: { obiecte: [], card: { titlu: '⭐ Forme de energie', randuri: ['Lumina: Soarele, becul, focul.', 'Căldura: Soarele, focul, soba.', 'Electricitatea: cu grijă la priză!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Lumina, căldura și electricitatea sunt forme de energie. Le folosim cu grijă.' });
  return [
    e('Ce ne dă și lumină, și căldură?', 'Soarele', ['zăpada', 'un nor']),
    e('Ce aparat folosim ca să coacem o prăjitură?', 'cuptorul', ['ventilatorul', 'radioul']),
    e('Ce aparat face vânt, adică mișcare?', 'ventilatorul', ['becul', 'lanterna']),
    e('De unde vine lumina ziua?', 'de la Soare', ['de la Lună', 'de la nori']),
    e('Ce este fulgerul?', 'electricitate', ['apă', 'zăpadă']),
    e('Unde nu băgăm niciodată degetele?', 'în priză', ['în mănuși', 'în buzunar']),
  ];
}
