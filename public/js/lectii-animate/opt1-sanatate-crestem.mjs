// Educație pentru sănătate (opțional), clasa I: Creștem și ne schimbăm – copilăria. Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-crestem', titlu: 'Creștem și ne schimbăm: copilăria', icon: '🌱', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-crestem'] };
export const CAPITOLE = ['Pornim', 'Cum creștem', 'Ce se schimbă', 'Ce ne ajută', 'Regula'];

const ETAPE = [
  { k: 'bebe', e: '👶', l: 'bebeluș', x: 150, y: 200, m: 70 },
  { k: 'copil', e: '🧒', l: 'copil', x: 312, y: 180, m: 100 },
  { k: 'mare', e: '🧑', l: 'adult', x: 474, y: 160, m: 130 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Știi că tu crești în fiecare zi, chiar și acum? Azi vorbim despre copilărie și despre cum creștem.', s: { obiecte: [{ k: 'planta', e: '🌱', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu nu simt că cresc. Cum îmi dau seama?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Crești încet, puțin câte puțin. Ca să vezi asta, compari: cum erai când erai bebeluș și cum ești acum.', s: { obiecte: ETAPE } },
  { c: 'B', poza: 'arata', t: 'Bebelușul doarme mult și bea lapte. Apoi învață să se ridice, să meargă și să vorbească. Acum, tu alergi, citești și scrii!', s: { obiecte: cu(ETAPE, 'bebe', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce poți face acum, dar nu puteai când erai bebeluș?', var: ['să scriu și să citesc', 'nimic nou'], corect: 'să scriu și să citesc', bine: 'Bravo! Ai crescut și ai învățat multe lucruri noi.', rau: 'Ai învățat multe de atunci! Acum știi să scrii și să citești.' }, s: { obiecte: ETAPE } },
  { c: 'B', poza: 'arata', t: 'Perioada în care ești copil se numește copilărie. Este timpul în care crești cel mai mult, te joci și înveți lucruri noi.', s: { obiecte: cu(ETAPE, 'copil', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește perioada în care ești copil?', var: ['copilăria', 'bătrânețea', 'vacanța'], corect: 'copilăria', bine: 'Corect! Acum ești în copilărie.', rau: 'Vacanța e doar o parte din an. Perioada în care ești copil se numește copilărie.' }, s: { obiecte: ETAPE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ce se schimbă în copilărie? Crești în înălțime. De aceea, hainele și pantofii de anul trecut îți rămân mici.', s: { obiecte: rand([['r', '📏', 'cresc'], ['t', '👕', 'haine noi'], ['p', '👟', 'pantofi noi']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'La vârsta ta, dinții de lapte încep să cadă, unul câte unul. În locul lor cresc dinții noi, definitivi, care rămân toată viața.', s: { obiecte: [{ k: 'dinte', e: '🦷', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Mie mi-a căzut un dinte! Și acum crește unul nou.' },
  { c: 'B', q: { text: 'Ce se întâmplă cu dinții de lapte?', var: ['cad, iar în locul lor cresc alții', 'rămân toată viața', 'se fac tot mai mici'], corect: 'cad, iar în locul lor cresc alții', bine: 'Perfect! Dinții noi trebuie îngrijiți, căci rămân toată viața.', rau: 'Dinții de lapte cad, iar în locul lor cresc dinții definitivi.' } },
  { c: 'B', poza: 'arata', t: 'Nu crește doar corpul. Crește și mintea: înveți să citești, să socotești și să-ți faci singur ghiozdanul.', s: { obiecte: rand([['c', '📖', 'citesc'], ['s', '🔢', 'socotesc'], ['g', '🎒', 'singur']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare copil crește în ritmul lui. Unii sunt mai înalți, alții mai scunzi, și e foarte bine așa. Creșterea nu este o întrecere!', s: { obiecte: [{ k: 'a', e: '🧒', x: 220, y: 170, m: 130 }, { k: 'b', e: '👧', x: 404, y: 185, m: 100 }] } },
  { c: 'B', q: { text: 'Colegul tău e mai scund decât tine. Ce e adevărat?', var: ['fiecare copil crește în ritmul lui', 'el nu crește deloc', 'e ceva rău'], corect: 'fiecare copil crește în ritmul lui', bine: 'Bravo! Toți creștem, dar fiecare în ritmul lui.', rau: 'Nu e nimic rău. Toți copiii cresc, fiecare în ritmul lui.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Ce mă ajută să cresc sănătos?' },
  { c: 'B', poza: 'arata', t: 'Te ajută somnul. În timp ce dormi, corpul crește și își reface puterile.', s: { obiecte: [{ k: 'somn', e: '😴', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Te mai ajută mâncarea variată, apa, mișcarea și joaca în aer liber.', s: { obiecte: rand([['h', '🥗', 'hrană variată'], ['a', '💧', 'apă'], ['m', '🚴', 'mișcare'], ['j', '🌳', 'joacă afară']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce ajută corpul să crească sănătos?', var: ['somnul și mișcarea', 'statul toată ziua pe tabletă', 'săritul peste mese'], corect: 'somnul și mișcarea', bine: 'Corect! Somnul și mișcarea ne ajută să creștem.', rau: 'Corpul are nevoie de somn, de mișcare și de mese la timp ca să crească sănătos.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: lipiți pe perete o bandă lungă de hârtie. Roagă un adult să te măsoare și să facă un semn în dreptul capului. Peste câteva luni, măsurați-vă din nou!', s: { obiecte: [{ k: 'banda', e: '📏', x: 220, y: 160, m: 120 }, { k: 'creion', e: '✏️', x: 404, y: 160, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Și o să mă uit la pozele mele de când eram bebeluș!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre creștere!', s: { obiecte: [], card: { titlu: '⭐ Creștem', randuri: ['Copilăria – timpul în care creștem mult', 'Cresc în înălțime, îmi cad dinții de lapte', 'Fiecare copil crește în ritmul lui', 'Mă ajută: somnul, hrana, mișcarea'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'În copilărie creștem și învățăm. Fiecare copil crește în ritmul lui. Ne ajută somnul, hrana și mișcarea.' });
  return [
    e('👶 Un bebeluș...', 'învață să meargă', ['merge la școală', 'își face temele']),
    e('Copilăria este timpul în care...', 'creștem și învățăm', ['mergem la serviciu', 'nu ne schimbăm deloc']),
    e('🦷 Dinții de lapte...', 'cad și cresc alții', ['rămân pentru totdeauna', 'nu cad niciodată']),
    e('Dinții definitivi rămân...', 'toată viața', ['o săptămână', 'până la vară']),
    e('Când creștem, hainele vechi ne rămân...', 'mici', ['mari', 'noi']),
    e('😴 Somnul ajută corpul să...', 'crească și să se refacă', ['obosească', 'se micșoreze']),
    e('Toți copiii cresc la fel de repede?', 'nu, fiecare în ritmul lui', ['da, exact la fel']),
    e('Ce ne ajută să creștem sănătoși?', 'hrana variată și mișcarea', ['statul în casă', 'somnul puțin']),
    e('📏 Ca să vezi cât ai crescut, te...', 'măsori', ['cânți', 'speli']),
  ];
}
