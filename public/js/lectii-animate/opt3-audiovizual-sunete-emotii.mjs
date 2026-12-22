// Opțional „Educație audiovizuală”, clasa a III-a: Sunete și emoții (fericire, tristețe, teamă, furie, surprindere,
// dezgust): ce emoții trezesc sunetele, muzica din filme și vocea; dezvoltarea empatiei prin sunete. Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-sunete-emotii', titlu: 'Sunete care ne fac să simțim', icon: '🎵', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-sunete-si-emotii'] };
export const CAPITOLE = ['Pornim', 'Sunete și emoții', 'Muzica din filme', 'Vocea', 'Empatia', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const EMOTII = rand([['fe', '😄', 'fericire'], ['tr', '😢', 'tristețe'], ['te', '😨', 'teamă'], ['fu', '😠', 'furie'], ['su', '😲', 'surprindere'], ['dz', '🤢', 'dezgust']], 150, { m: 60 });
const MUZICA = coloanaCuv([['m1', '⚡ rapidă, înaltă: veselie'], ['m2', '🐢 lentă, joasă: tristețe sau liniște'], ['m3', '🌑 joasă, tot mai tare: teamă, încordare']], 90, { m: 24, bg: '#bfdbfe' }, 85);
const VOCE = coloanaCuv([['v1', '😄 fericit: repede, vocea urcă'], ['v2', '😢 trist: încet și rar'], ['v3', '😠 furios: tare și apăsat']], 90, { m: 24, bg: '#fde68a' }, 85);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. Azi ascultăm cu urechile, dar și cu inima. Descoperim cum ne fac sunetele să simțim.', s: { obiecte: [{ k: 'nota', e: '🎵', x: 230, y: 150, m: 110 }, { k: 'inima', e: '💗', x: 400, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Când aud tunetul noaptea, mă sperii puțin. E normal?' },
  { c: 'B', poza: 'arata', t: 'Da, e normal. Tunetul este un sunet puternic și neașteptat, iar corpul nostru tresare. Apoi ne liniștim, pentru că știm că suntem în siguranță în casă.', s: { obiecte: [{ k: 'tunet', e: '⛈️', x: 200, y: 150, m: 110 }, { k: 'casa', e: '🏠', x: 424, y: 150, m: 110 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunetele pot trezi în noi multe emoții: fericire, tristețe, teamă, furie, surprindere și dezgust.', s: { obiecte: EMOTII } },
  { c: 'B', poza: 'arata', t: 'Râsul unui copil sau cântecul păsărilor dimineața ne aduc fericire. Scâncetul unui cățel singur ne poate întrista.', s: { obiecte: cu(EMOTII, ['fe', 'tr'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O bubuitură bruscă ne surprinde. Un mârâit adânc, în întuneric, ne poate speria. Strigătele și ușile trântite ne duc cu gândul la furie.', s: { obiecte: cu(EMOTII, ['su', 'te', 'fu'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Iar un sunet lipicios, ca de noroi care plescăie, ne poate face să strâmbăm din nas, a dezgust.', s: { obiecte: cu(EMOTII, 'dz', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce emoție ne trezește de obicei râsul unui prieten?', var: ['fericire', 'teamă', 'dezgust'], corect: 'fericire', bine: 'Corect! Râsul prietenilor ne umple de bucurie.', rau: 'Râsul este un sunet vesel. De obicei ne aduce fericire.' }, s: { obiecte: EMOTII } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Muzica are mare putere. O melodie rapidă, cu sunete înalte și vesele, ne face să ne mișcăm și să zâmbim.', s: { obiecte: cu(MUZICA, 'm1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O melodie lentă, cu sunete joase, ne poate face să ne simțim triști sau liniștiți. Iar sunetele joase, care cresc încet, ne pot face să simțim teamă sau încordare.', s: { obiecte: cu(MUZICA, ['m2', 'm3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'De aceea filmele au muzică. Muzica ne pregătește: ne spune că vine ceva vesel, ceva trist sau ceva misterios.', s: { obiecte: MUZICA } },
  { c: 'C', poza: 'gandeste', t: 'Acum înțeleg de ce, în desenele animate, muzica devine joasă chiar înainte să apară lupul!' },
  { c: 'B', q: { text: 'O melodie lentă, cu sunete joase, ne face să simțim mai degrabă...', var: ['tristețe sau liniște', 'furie mare', 'dezgust'], corect: 'tristețe sau liniște', bine: 'Bravo! Melodiile lente și joase ne liniștesc sau ne întristează.', rau: 'Muzica lentă și joasă ne face de obicei să ne simțim liniștiți sau triști.' }, s: { obiecte: MUZICA } },
  { c: 'B', poza: 'arata', t: 'Încearcă în clasă sau acasă: ascultă două melodii diferite, alese de un adult. După fiecare, desenează o față care arată ce ai simțit și alege o culoare potrivită.', s: { obiecte: rand([['as', '🎧', 'ascult'], ['des', '🙂', 'desenez fața'], ['cul', '🖍️', 'aleg culoarea']], 150, { m: 90 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și vocea noastră transmite emoții. Aceeași propoziție poate suna veselă, tristă sau speriată, după cum o spunem.', s: { obiecte: [{ k: 'voce', e: '🗣️', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Când suntem fericiți, vorbim mai repede și vocea urcă. Când suntem triști, vorbim încet și rar. Când suntem furioși, vorbim tare și apăsat.', s: { obiecte: VOCE } },
  { c: 'C', poza: 'gandeste', t: 'Hai să încercăm! Spun: Am primit o scrisoare. Întâi cu bucurie, apoi cu tristețe, apoi cu surprindere.' },
  { c: 'B', poza: 'arata', t: 'Excelent exercițiu! Faceți-l în perechi: unul spune propoziția cu o emoție, celălalt ghicește care este.', s: { obiecte: [et('prop', '✉️ Am primit o scrisoare.', 312, 110, '#ffffff', 28), et('cum', '😄 bucurie · 😢 tristețe · 😲 surprindere', 312, 230, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Colegul vorbește încet, rar și cu vocea stinsă. Ce simte probabil?', var: ['tristețe', 'bucurie', 'furie'], corect: 'tristețe', bine: 'Corect! Vocea încetă și rară arată de obicei tristețe.', rau: 'Când suntem veseli vorbim repede, când suntem furioși vorbim tare. Vocea încetă și rară arată tristețe.' }, s: { obiecte: VOCE } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Când auzi emoția din vocea cuiva și încerci să înțelegi ce simte, ai empatie. La telefon nu vedem fața, dar vocea ne spune multe.', s: { obiecte: [{ k: 'tel', e: '📞', x: 200, y: 150, m: 110 }, { k: 'inima', e: '💗', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă bunica îți spune la telefon că e bine, dar vocea îi sună obosită, o poți întreba blând: Ești sigură? Vrei să-mi povestești?' },
  { c: 'B', q: { text: 'Auzi un copil plângând singur în parc. Ce faci?', var: ['chem un adult care să-l ajute', 'râd', 'mă prefac că n-am auzit'], corect: 'chem un adult care să-l ajute', bine: 'Bravo! Ai auzit tristețea lui și ai chemat pe cineva care îl poate ajuta.', rau: 'Plânsul arată că un copil e trist sau speriat. Cel mai bine este să chemi un adult care să-l ajute.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum ascult altfel! Nu doar ce spun prietenii, ci și cum o spun.' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: sunetele ne fac să simțim și ne ajută să-i înțelegem pe ceilalți.', s: { obiecte: [], card: { titlu: '⭐ Sunete și emoții', randuri: ['🎵 Sunetele și muzica trezesc emoții', '⚡ Rapid și înalt: veselie. Lent și jos: tristețe sau liniște', '🗣️ Vocea arată ce simte omul', '💗 Ascult cu empatie și chem ajutor când e nevoie'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Sunetele, muzica și vocea ne trezesc emoții. Empatia înseamnă să auzi ce simte celălalt.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Râsul unui copil ne aduce de obicei...', 'fericire', ['dezgust', 'furie']),
    e('O bubuitură bruscă ne produce...', 'surprindere', ['plictiseală', 'somn']),
    e('O melodie rapidă și veselă ne face să simțim...', 'bucurie', ['tristețe', 'teamă']),
    e('De ce au filmele muzică?', 'ne ajută să simțim povestea', ['ca să fie mai lungi', 'fără niciun motiv']),
    e('Cum vorbește de obicei cineva furios?', 'tare și apăsat', ['încet și rar', 'în șoaptă']),
    e('O voce tristă este de obicei...', 'încetă și rară', ['tare și rapidă', 'veselă']),
    e('Empatia prin sunete înseamnă...', 'să înțeleg emoția din vocea cuiva', ['să dau muzica tare', 'să nu ascult']),
    e('Care dintre acestea NU este o emoție?', 'volumul', ['teama', 'surprinderea', 'tristețea'], 'Volumul arată cât de tare e un sunet. Nu este o emoție.'),
    e('Auzi un copil plângând singur. Ce faci?', 'chem un adult', ['râd', 'plec repede'], 'Când cineva are nevoie de ajutor, chemăm un adult.'),
  ];
}
