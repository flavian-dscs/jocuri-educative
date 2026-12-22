// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Vesel, trist, duios sau de leagăn: caracterul cântecelor. Profesor: Noti.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-caracter', titlu: 'Vesel, trist, duios sau de leagăn: caracterul cântecelor', icon: '🎭', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-vesel-sau-trist'] };
export const CAPITOLE = ['Pornim', 'Vesel și trist', 'Duios și de leagăn', 'De joc și de drumeție', 'Regula'];

const FETE = rand([['vesel', '😄', 'vesel'], ['trist', '😢', 'trist'], ['duios', '🥰', 'duios']], 150, { m: 100 });
const MISCARI = rand([['joc', '💃', 'de joc'], ['drum', '🥾', 'de drumeție'], ['leagan', '🧸', 'de leagăn']], 150, { m: 100 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi aflăm că fiecare cântec are felul lui de a fi, ca oamenii: poate fi vesel, trist sau blând.', s: { obiecte: FETE } },
  { c: 'C', poza: 'gandeste', t: 'Cum știu dacă un cântec e vesel?' },
  { c: 'B', poza: 'bucuros', t: 'Asculți melodia și cuvintele. Ele îți spun ce simte cântecul. Asta se numește caracterul cântecului.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un cântec vesel e sprinten și luminos. Ne vine să zâmbim și să bătem din palme.', s: { obiecte: cu(FETE, 'vesel', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un cântec trist e mai rar și mai încet. Fața noastră devine serioasă, iar mișcările sunt lente.', s: { obiecte: cu(FETE, 'trist', { lumina: true }) } },
  { c: 'B', q: { text: 'Un cântec sprinten, care ne face să zâmbim, este...', var: ['vesel', 'trist'], corect: 'vesel', bine: 'Corect! E un cântec vesel.', rau: 'Cântecul sprinten, care ne face să zâmbim, este vesel.' }, s: { obiecte: FETE } },
  { c: 'B', q: { text: 'Ce față facem la un cântec trist?', var: ['serioasă, liniștită', 'cu zâmbet mare', 'ne strâmbăm'], corect: 'serioasă, liniștită', bine: 'Bravo! Fața arată ce spune cântecul.', rau: 'La un cântec trist, fața devine serioasă și liniștită.' }, s: { obiecte: cu(FETE, 'trist', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Un cântec duios e blând și cald, ca o îmbrățișare. Îl cântăm încet și frumos.', s: { obiecte: cu(FETE, 'duios', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cântecul de leagăn e lin și încet. Îl cântă mama ca să adoarmă puiul. Noi legănăm brațele, așa, încet.', s: { obiecte: [{ k: 'leagan', e: '🧸', l: 'nani, nani', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'Bunica îmi cânta nani, nani când eram mic!' },
  { c: 'B', q: { text: 'Cântecul care ne ajută să adormim este...', var: ['de leagăn', 'de joc', 'de drumeție'], corect: 'de leagăn', bine: 'Corect! E lin și încet, ca un leagăn.', rau: 'Cântecul pentru adormit este cântecul de leagăn.' }, s: { obiecte: cu(MISCARI, 'leagan', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cântecul de joc ne pune picioarele în mișcare: ne prindem de mâini și dansăm în cerc.', s: { obiecte: cu(MISCARI, 'joc', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cântecul de drumeție are pași voinici, egali. Îl cântăm când mergem în excursie: stâng, drept!', s: { obiecte: cu(MISCARI, 'drum', { lumina: true }) } },
  { c: 'B', q: { text: 'La un cântec de drumeție...', var: ['mergem cu pași voinici', 'adormim', 'plângem'], corect: 'mergem cu pași voinici', bine: 'Bravo! Pași egali, ca în excursie.', rau: 'Cântecul de drumeție are pași voinici, egali.' }, s: { obiecte: cu(MISCARI, 'drum', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, ascultă un cântec cu cineva din familie. Arătați cu fața și cu mâinile dacă e vesel, trist sau de leagăn.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cântecele pot fi vesele, triste, duioase, de joc, de leagăn sau de drumeție. Fața și mișcările arată ce spune cântecul.', s: { obiecte: [], card: { titlu: '⭐ Caracterul cântecului', randuri: ['😄 vesel · 😢 trist · 🥰 duios', '🧸 leagăn · 💃 joc · 🥾 drumeție', 'Arăt cu fața și cu mișcarea'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ascultă melodia și cuvintele: ele spun dacă un cântec e vesel, trist, duios, de joc, de leagăn sau de drumeție.' });
  return [
    e('😄 Un cântec sprinten și luminos este...', 'Un cântec sprinten și luminos este...', 'vesel', ['trist', 'de leagăn']),
    e('🧸 Cântecul pentru adormit este...', 'Cântecul pentru adormit este...', 'de leagăn', ['de joc', 'de drumeție']),
    e('💃 La cântecul de joc...', 'La cântecul de joc...', 'dansăm', ['dormim', 'tăcem']),
    e('🥾 Cântecul de drumeție îl cântăm...', 'Cântecul de drumeție îl cântăm...', 'în excursie', ['în somn', 'la baie']),
    e('Un cântec blând și cald este...', null, 'duios', ['gălăgios', 'supărat']),
    e('😢 Un cântec trist e de obicei...', 'Un cântec trist e de obicei...', 'rar și încet', ['repede și tare', 'fără sunet']),
    e('La cântecul de leagăn, brațele...', null, 'se leagănă încet', ['bat tare', 'stau sus']),
    e('Ce simte un cântec ne arată...', null, 'melodia și cuvintele', ['culoarea cărții', 'ceasul']),
  ];
}
