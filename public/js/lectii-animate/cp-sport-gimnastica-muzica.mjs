// Educație fizică, clasa pregătitoare: Exprimăm prin mișcare: echilibru, gimnastică pe muzică, pantomimă. Profesor: Iepu.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-gimnastica-muzica', titlu: 'Gimnastică pe muzică și pantomimă', icon: '🎭', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['0-educatie-fizica-gimnastica-pe-muzica'] };
export const CAPITOLE = ['Pornim', 'Echilibrul', 'Pe muzică', 'Pantomima', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Corpul nostru poate spune lucruri fără cuvinte. Azi ne exprimăm prin mișcare!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Echilibrul: stăm într-un picior, ca barza, cu brațele lateral. Câte secunde poți sta?', s: { obiecte: [{ k: 'd', e: '🦩', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce pasăre stă într-un picior?', var: ['barza', 'vrabia care zboară', 'pinguinul'], corect: 'barza', bine: 'Corect! Barza e campioana echilibrului.', rau: 'Barza stă într-un picior.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Gimnastica pe muzică: facem exercițiile în ritmul cântecului, toți deodată, ca o echipă.', s: { obiecte: [{ k: 'd', e: '🎵', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Pe muzică repede ne mișcăm repede, pe muzică lentă ne întindem încet.' },
  { c: 'B', q: { text: 'Cum facem gimnastica pe muzică?', var: ['în ritmul cântecului', 'fiecare cum vrea', 'fără să ascultăm'], corect: 'în ritmul cântecului', bine: 'Bravo!', rau: 'Gimnastica pe muzică se face în ritmul cântecului.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pantomima: arătăm o acțiune doar prin gesturi, fără să vorbim. Ceilalți ghicesc ce facem.', s: { obiecte: rand([['dinti', '🪥'], ['carte', '📖'], ['inot', '🏊']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu mă prefac că mă spăl pe dinți. Ghicește!' },
  { c: 'B', q: { text: 'La pantomimă avem voie să vorbim?', var: ['nu, doar gesturi', 'da, cât vrem', 'doar strigăm'], corect: 'nu, doar gesturi', bine: 'Corect! Corpul vorbește în locul nostru.', rau: 'La pantomimă nu vorbim, folosim doar gesturi.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: echilibru ca barza, mișcare pe muzică și pantomimă fără cuvinte!', s: { obiecte: [], card: { titlu: '⭐ Exprimăm prin mișcare', randuri: ['Echilibru: ca barza', 'Gimnastică pe muzică', 'Pantomimă: doar gesturi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Echilibrul: într-un picior. Gimnastica pe muzică: în ritm. Pantomima: doar gesturi, fără cuvinte.' });
  return [
    e('🎭 Jocul în care arătăm prin gesturi, fără cuvinte, e...', 'Jocul în care arătăm prin gesturi, fără cuvinte, cum se numește?', 'pantomima', ['fotbalul', 'cititul']),
    e('🏊 Mișcăm brațele ca la înot. Ce arătăm?', 'Mișcăm brațele ca la înot. Ce arătăm?', 'înotul', ['cititul', 'somnul']),
    e('Pe muzică lentă ne mișcăm...', null, 'încet', ['foarte repede', 'deloc']),
    e('🦩 Într-un picior ne exersăm...', 'Stând într-un picior, ce exersăm?', 'echilibrul', ['cântatul', 'scrisul']),
    e('La gimnastica pe muzică ne mișcăm...', null, 'toți deodată', ['fiecare altfel', 'pe rând, foarte rar']),
  ];
}
