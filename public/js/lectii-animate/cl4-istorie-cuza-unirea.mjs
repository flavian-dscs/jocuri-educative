// Istorie, clasa a IV-a: Alexandru Ioan Cuza și Unirea. Moldova și Țara Românească, două principate cu aceeași limbă;
// dorința de unire, „Hora Unirii” de Vasile Alecsandri; dubla alegere: 5 ianuarie 1859 la Iași, 24 ianuarie 1859 la
// București; 1862: un singur guvern, capitala București, numele România; reformele: școala primară obligatorie și gratuită
// (1864), țăranii primesc pământ (1864), universitățile din Iași și București; 24 ianuarie – Ziua Unirii Principatelor.
// Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-cuza-unirea', titlu: 'Alexandru Ioan Cuza și Unirea', icon: '🤝', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-cuza-unirea'] };
export const CAPITOLE = ['Pornim', 'Dubla alegere', 'Reformele lui Cuza', 'Ziua Unirii', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🤝', 'Unirea Principatelor', 200, 140, 100), ob('s2', '🎩', 'Alexandru Ioan Cuza', 430, 140, 100), et('s3', '24 ianuarie 1859', 312, 290, '#fde68a', 24)];
const DOUA = [et('d1', 'Moldova', 200, 120, '#bbf7d0', 24), et('d2', 'Țara Românească', 440, 120, '#bfdbfe', 24), et('d3', 'aceeași limbă, aceleași obiceiuri', 312, 220, '#ffffff', 20), et('d4', 'PRINCIPATE: țări conduse de un domn (principe)', 312, 300, '#fffbea', 17)];
const HORA = [ob('h1', '💃', '„Hai să dăm mână cu mână...”', 200, 130, 100), ob('h2', '✍️', 'Vasile Alecsandri', 430, 130, 100), et('h3', '„Hora Unirii”', 312, 290, '#fde68a', 24)];
const ALEGERE = [ob('a1', '🗳️', 'Iași, 5 ianuarie 1859', 170, 130, 90), ob('a2', '🗳️', 'București, 24 ianuarie 1859', 460, 130, 90), et('a3', 'același domn în ambele țări: Cuza', 312, 290, '#bbf7d0', 21)];
const ROMANIA = [ob('r1', '🏛️', 'un singur guvern', 112, 130, 80), ob('r2', '🏙️', 'capitala: București', 312, 130, 80), ob('r3', '🇷🇴', 'numele: România', 512, 130, 80), et('r4', '1862: unirea deplină', 312, 290, '#fde68a', 22)];
const REFORME = [ob('f1', '🏫', 'școala primară obligatorie și gratuită', 170, 130, 90), ob('f2', '🌾', 'țăranii primesc pământ', 460, 130, 90), et('f3', 'reformele lui Cuza, 1864', 312, 290, '#bbf7d0', 22)];
const UNIV = [ob('u1', '🎓', 'Universitatea din Iași', 200, 130, 100), ob('u2', '🎓', 'Universitatea din București', 430, 130, 100), et('u3', 'primele universități moderne ale țării', 312, 290, '#fffbea', 20)];
const ZIUA = [ob('z1', '📅', '24 ianuarie', 170, 130, 90), ob('z2', '💃', 'Hora Unirii, în piețe', 460, 130, 90), et('z3', 'Ziua Unirii Principatelor Române', 312, 290, '#fde68a', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi aflăm cum s-au unit Moldova și Țara Românească, sub conducerea lui Alexandru Ioan Cuza. Așa a luat naștere statul care se va numi România.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Acum mai bine de o sută cincizeci de ani, Moldova și Țara Românească erau două țări separate, fiecare cu domnul ei. Le spuneam principate. Oamenii vorbeau însă aceeași limbă și aveau aceleași obiceiuri.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'gandeste', t: 'Atunci de ce nu erau o singură țară?' },
  { c: 'B', poza: 'arata', t: 'Asta și-au dorit tot mai mulți oameni. Poetul Vasile Alecsandri a scris Hora Unirii, care îi chema pe toți să se prindă în aceeași horă: Hai să dăm mână cu mână, cei cu inima română!', s: { obiecte: HORA } },
  { c: 'B', q: { text: 'Cine a scris „Hora Unirii”?', var: ['Vasile Alecsandri', 'Mihai Eminescu', 'Ion Creangă'], corect: 'Vasile Alecsandri', bine: 'Corect! Vasile Alecsandri a scris Hora Unirii.', rau: 'Hora Unirii a fost scrisă de poetul Vasile Alecsandri.' }, s: { obiecte: HORA } },

  // Dubla alegere
  { cap: 1, c: 'B', poza: 'arata', t: 'Marile puteri ale Europei nu voiau ca cele două țări să aibă un singur domn. Românii au găsit însă o soluție isteață. Pe cinci ianuarie o mie opt sute cincizeci și nouă, la Iași, Moldova l-a ales domn pe Alexandru Ioan Cuza.', s: { obiecte: cu(ALEGERE, 'a1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi, pe douăzeci și patru ianuarie, la București, și Țara Românească l-a ales domn tot pe Cuza! Nicio regulă nu interzicea asta. Așa, cele două țări au avut același conducător. Aceasta a fost Unirea Principatelor.', s: { obiecte: ALEGERE } },
  { c: 'B', q: { text: 'Cum s-au unit Moldova și Țara Românească în 1859?', rostit: 'Cum s-au unit Moldova și Țara Românească în o mie opt sute cincizeci și nouă?', var: ['l-au ales domn pe același om', 'au construit un zid', 'au făcut o hartă nouă'], corect: 'l-au ales domn pe același om', bine: 'Bravo! Amândouă l-au ales domn pe Alexandru Ioan Cuza.', rau: 'Ambele țări l-au ales domn pe același om, Alexandru Ioan Cuza. Așa s-au unit.' }, s: { obiecte: ALEGERE } },
  { c: 'B', poza: 'arata', t: 'Cuza a lucrat apoi ca unirea să fie deplină. În o mie opt sute șaizeci și doi, cele două țări au avut un singur guvern și o singură capitală, București. Noul stat a început să fie numit România.', s: { obiecte: ROMANIA } },
  { c: 'B', q: { text: 'Care a devenit capitala țării unite?', var: ['București', 'Iași', 'Alba Iulia'], corect: 'București', bine: 'Corect! Bucureștiul a devenit capitala țării unite.', rau: 'Iașiul era capitala Moldovei. Capitala țării unite a devenit Bucureștiul.' }, s: { obiecte: cu(ROMANIA, 'r2', { lumina: true }) } },

  // Reformele lui Cuza
  { cap: 2, c: 'B', poza: 'arata', t: 'Cuza a făcut și multe schimbări importante, numite reforme. Prin legea școlii din o mie opt sute șaizeci și patru, școala primară a devenit obligatorie și gratuită. Toți copiii trebuiau să învețe carte, fără să plătească.', s: { obiecte: REFORME } },
  { c: 'C', poza: 'bucuros', t: 'Deci și noi mergem la școală gratuit datorită lui Cuza!' },
  { c: 'B', poza: 'arata', t: 'Într-un fel, da! Tot atunci, țăranii, care munceau pământul boierilor, au primit pământ al lor. Iar la Iași și la București s-au deschis primele universități moderne ale țării.', s: { obiecte: UNIV } },
  { c: 'B', q: { text: 'Ce a hotărât legea școlii a lui Cuza?', var: ['școala primară obligatorie și gratuită', 'școala doar pentru băieți', 'școala doar duminica'], corect: 'școala primară obligatorie și gratuită', bine: 'Bravo! De atunci, toți copiii trebuiau să meargă la școala primară, fără să plătească.', rau: 'Legea lui Cuza a făcut școala primară obligatorie și gratuită, pentru toți copiii.' }, s: { obiecte: cu(REFORME, 'f1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce au primit țăranii prin reforma lui Cuza?', var: ['pământ al lor', 'castele', 'corăbii'], corect: 'pământ al lor', bine: 'Corect! Țăranii, care munceau pământul altora, au primit pământ al lor.', rau: 'Țăranii au primit pământ al lor, pe care să-l muncească pentru familiile lor.' }, s: { obiecte: cu(REFORME, 'f2', { lumina: true }) } },

  // Ziua Unirii
  { cap: 3, c: 'B', poza: 'arata', t: 'Cuza a domnit până în o mie opt sute șaizeci și șase. Dar Unirea a rămas. În fiecare an, pe douăzeci și patru ianuarie, sărbătorim Ziua Unirii Principatelor Române. În multe orașe, oamenii se prind în piețe în Hora Unirii.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'În ce zi sărbătorim Unirea Principatelor?', var: ['douăzeci și patru ianuarie', 'întâi decembrie', 'întâi martie'], corect: 'douăzeci și patru ianuarie', bine: 'Bravo! Pe douăzeci și patru ianuarie sărbătorim Unirea Principatelor.', rau: 'Întâi decembrie e Ziua Națională, a Marii Uniri. Unirea Principatelor o sărbătorim pe douăzeci și patru ianuarie.' }, s: { obiecte: ZIUA } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Cuza și Unire.', s: { obiecte: [], card: { titlu: '⭐ Alexandru Ioan Cuza și Unirea', randuri: ['1859: Moldova și Țara Românească îl aleg domn pe Cuza.', '1862: un singur guvern, capitala București, numele România.', 'Reformele: școala primară obligatorie și gratuită; pământ pentru țărani.', '24 ianuarie: Ziua Unirii Principatelor; Hora Unirii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alexandru Ioan Cuza: domn al ambelor țări din o mie opt sute cincizeci și nouă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce țări s-au unit în 1859?', 'Ce țări s-au unit în o mie opt sute cincizeci și nouă?', 'Moldova și Țara Românească', ['Moldova și Transilvania', 'Transilvania și Dobrogea'], 'Unirea Principatelor: Moldova și Țara Românească.'),
    e('Cine a fost ales domn în ambele țări?', null, 'Alexandru Ioan Cuza', ['Mihai Viteazul', 'Carol I'], 'Alexandru Ioan Cuza a fost ales în ambele țări.'),
    e('Unde a fost ales Cuza prima dată?', null, 'la Iași', ['la Cluj', 'la Constanța'], 'La Iași, pe cinci ianuarie, în Moldova.'),
    e('Ce înseamnă „reformă”?', null, 'o schimbare importantă', ['o horă', 'o cetate'], 'Reforma este o schimbare importantă în viața țării.'),
    e('În ce oraș s-a deschis una dintre primele universități moderne?', null, 'Iași', ['Sighișoara', 'Mangalia'], 'Primele universități moderne au fost la Iași și la București.'),
    e('Ce cântec se joacă pe 24 ianuarie?', 'Ce cântec se joacă pe douăzeci și patru ianuarie?', 'Hora Unirii', ['Imnul Europei', 'Colindul'], 'De Ziua Unirii, oamenii se prind în Hora Unirii.'),
  ];
}
