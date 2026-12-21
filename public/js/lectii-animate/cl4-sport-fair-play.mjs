// Educație fizică, clasa a IV-a: Fair-play. Ce știm (felicităm, strângem mâna, încurajăm cu numele); ce înseamnă
// fair-play (joc cinstit, respect pentru coechipieri, adversari, arbitri); formele lui în întreceri (respectăm regulile
// și decizia arbitrului, nu trișăm, recunoaștem greșeala, ajutăm adversarul căzut) și în activitățile fără clasament;
// încurajarea coechipierilor și felicitarea adversarilor; fete și băieți, împreună, cu aceleași șanse și același
// respect. Programa: 4-educatie-fizica-fair-play. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-fair-play', titlu: 'Fair-play: respect pentru coechipieri, adversari și arbitri', icon: '🤝', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-fair-play'] };
export const CAPITOLE = ['Pornim', 'Ce este fair-play-ul', 'Coechipieri și adversari', 'Fete și băieți, împreună', 'Regula'];

const ob = (k, e, l, x, y, m = 80) => ({ k, e, l, x, y, m, cls: 'ingust' });
const RESPECT = [ob('co', '🧑‍🤝‍🧑', 'coechipierii', 130, 130, 90), ob('ad', '🤝', 'adversarii', 312, 130, 90), ob('ar', '🧑‍⚖️', 'arbitrii', 494, 130, 90)];
const INTRECERE = coloanaCuv([['i1', '✅ respect regulile și arbitrul'], ['i2', '✅ pornesc doar la semnal'], ['i3', '✅ recunosc greșeala mea'], ['i4', '✅ ajut adversarul căzut']], 80, { m: 22, bg: '#dcfce7' }, 66);
const INCURAJ = coloanaCuv([['n1', '„Bună pasă, Ana!”'], ['n2', '„Nu-i nimic, Dan, mai încercăm!”'], ['n3', '👏 aplauze · ✋ bate palma']], 90, { m: 22, bg: '#fef9c3' }, 72);
const FINALUL = coloanaCuv([['f1', '🤝 strângem mâna'], ['f2', '„Felicitări! Joc frumos!”'], ['f3', '👏 aplaudăm adversarii']], 90, { m: 22, bg: '#e0f2fe' }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că la final ne strângem mâna și că încurajăm colegii spunându-le pe nume ce au făcut bine. Azi aflăm ce înseamnă fair-play, cum îl arătăm în întreceri și în joacă și de ce fetele și băieții au aceleași drepturi pe teren.', s: { obiecte: [ob('fp', '🤝', 'fair-play', 312, 160, 120)] } },

  // Ce este fair-play-ul
  { cap: 1, c: 'B', poza: 'arata', t: 'Fair-play sunt două cuvinte englezești și se citesc fer plei. Înseamnă joc cinstit. Cine are fair-play respectă regulile, dar și oamenii: coechipierii, adversarii și arbitrii.', s: { obiecte: RESPECT } },
  { c: 'B', poza: 'arata', t: 'În întreceri, fair-play înseamnă să respecți regulile și decizia arbitrului, să pornești doar la semnal, să recunoști când ai greșit și să ajuți un adversar care a căzut.', s: { obiecte: INTRECERE } },
  { c: 'B', q: { text: 'Ce înseamnă fair-play?', var: ['joc cinstit, cu respect', 'să câștigi oricum', 'să joci foarte repede'], corect: 'joc cinstit, cu respect', bine: 'Corect! Fair-play înseamnă joc cinstit, cu respect pentru toți.', rau: 'Fair-play nu înseamnă să câștigi oricum. Înseamnă joc cinstit, cu respect pentru coechipieri, adversari și arbitri.' } },
  { c: 'C', poza: 'gandeste', t: 'Și când nu e o întrecere, mai e nevoie de fair-play?' },
  { c: 'B', poza: 'arata', t: 'Da! La încălzire, la exercițiile în perechi sau la jocurile fără clasament, ne așteptăm rândul, împărțim mingile, ajutăm un coleg care învață mai greu și nu râdem de greșeli.' },
  { c: 'B', q: { text: 'La ștafetă, colegul tău pornește înainte să fie atins. Este fair-play?', var: ['nu, e un fel de a trișa', 'da, dacă nu vede nimeni', 'da, e mai repede'], corect: 'nu, e un fel de a trișa', bine: 'Corect! Pornim doar când suntem atinși sau primim bastonul.', rau: 'La ștafetă pornim abia când suntem atinși. Pornirea mai devreme e un fel de a trișa, chiar dacă nu o vede nimeni.' } },

  // Coechipieri și adversari
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe coechipieri îi încurajăm, cu numele lor și cu fapta bună. După o greșeală le spunem o vorbă bună, nu le facem reproșuri. Și aplauzele sau bătutul palmei ajută.', s: { obiecte: INCURAJ } },
  { c: 'B', q: { text: 'Colegul tău a ratat o pasă. Ce îi spui?', var: ['Nu-i nimic, mai încercăm!', 'Din cauza ta pierdem!', 'Nu-i mai dau mingea.'], corect: 'Nu-i nimic, mai încercăm!', bine: 'Bravo! O vorbă bună îl ajută să joace mai bine.', rau: 'Reproșurile îl întristează și îl fac să greșească din nou. O vorbă bună îl ajută.' } },
  { c: 'B', poza: 'arata', t: 'Pe adversari îi respectăm. La final, ne strângem mâna și le spunem: Felicitări, joc frumos! Îi aplaudăm, chiar dacă au câștigat ei.', s: { obiecte: FINALUL } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă am câștigat noi? Ne putem bucura?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur că vă bucurați! Dar fără să râdeți de cei care au pierdut. Câștigătorul bun își felicită adversarul pentru efort.' },
  { c: 'B', q: { text: 'Echipa ta a câștigat. Ce faci la final?', var: ['strâng mâna adversarilor', 'râd de cei care au pierdut', 'plec repede'], corect: 'strâng mâna adversarilor', bine: 'Corect! Câștigătorul bun își respectă adversarii.', rau: 'Ne bucurăm, dar fără să râdem de nimeni. Strângem mâna adversarilor și îi felicităm pentru efort.' } },

  // Fete și băieți, împreună
  { cap: 3, c: 'B', poza: 'arata', t: 'La ora de sport, fetele și băieții joacă adesea în aceeași echipă. Toți primesc mingea, toți pot fi căpitani și toți au aceleași șanse.', s: { obiecte: [ob('fb', '👧👦', 'aceleași șanse', 312, 160, 110)] } },
  { c: 'B', poza: 'arata', t: 'Nu există sporturi doar pentru băieți sau doar pentru fete. Fetele joacă fotbal, iar băieții fac gimnastică și dans. Și nu folosim vorbe care jignesc, ca Joci ca o fată.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cineva din echipă aleargă mai încet decât ceilalți?' },
  { c: 'B', poza: 'bucuros', t: 'Fiecare copil are ritmul lui. Îl încurajăm și îi dăm aceleași șanse. Fair-play înseamnă să respectăm toate diferențele dintre noi.' },
  { c: 'B', q: { text: 'Un coleg nu-i pasează mingea unei fete, deși e liberă. Este corect?', var: ['nu, toți primesc mingea', 'da, fetele nu joacă', 'da, dacă vrea el'], corect: 'nu, toți primesc mingea', bine: 'Corect! Pasăm coechipierului liber, fată sau băiat.', rau: 'În echipă, toți au aceleași șanse. Pasăm coechipierului care e liber, fie fată, fie băiat.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile fair-play-ului.', s: { obiecte: [], card: { titlu: '⭐ Fair-play', randuri: ['Fair-play înseamnă joc cinstit, cu respect', 'Respect regulile și decizia arbitrului', 'Nu trișez și îmi recunosc greșeala', 'Încurajez coechipierii, cu numele lor', 'Felicit adversarii la final', 'Fete și băieți: aceleași șanse'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fair-play înseamnă joc cinstit: respectăm regulile, arbitrul, coechipierii și adversarii, nu trișăm, ne recunoaștem greșelile și le dăm tuturor aceleași șanse.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Fair-play înseamnă...', null, 'joc cinstit', ['joc rapid', 'joc fără reguli']),
    e('La final, adversarilor le spunem...', null, 'Felicitări, joc frumos!', ['Ați avut noroc!', 'Nimic.']),
    e('Un adversar a căzut lângă tine. Ce faci?', null, 'îl ajut să se ridice', ['trec mai departe', 'râd de el']),
    e('Mingea a ieșit de la tine, dar arbitrul n-a văzut. Ce faci?', null, 'recunosc că a ieșit de la mine', ['tac', 'spun că a fost adversarul']),
    e('Cum încurajezi un coleg?', null, 'cu numele lui și fapta bună', ['țipând la el', 'întorcându-i spatele']),
    e('Poate o fată să fie căpitanul echipei?', null, 'da, ca oricine', ['nu, niciodată'], 'Fetele și băieții au aceleași șanse la ora de sport.'),
    e('Fair-play avem nevoie...', null, 'și în întreceri, și în joacă', ['doar în meciuri', 'doar la concursuri mari'], 'Fair-play arătăm și la încălzire, la exerciții în perechi și la jocurile fără clasament.'),
    e('Echipa ta a pierdut. Ce faci?', null, 'felicit câștigătorii', ['mă cert cu arbitrul', 'plec supărat']),
  ];
}
