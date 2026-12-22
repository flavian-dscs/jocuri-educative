// Opțional „Educație audiovizuală”, clasa a III-a: Mesajul explicit (spus) și mesajul latent (ascuns) în reclame,
// clipuri de pe platforme, campanii de conștientizare, filme și rețele de socializare. Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-reclame', titlu: 'Reclame și clipuri: mesajul spus și mesajul ascuns', icon: '📢', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-reclame-mesaj-ascuns'] };
export const CAPITOLE = ['Pornim', 'Două mesaje', 'Reclama', 'Clipuri și campanii', 'Detectivul de mesaje', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const MESAJE = [et('exp', '💬 spus: Cumpără mașinuța!', 312, 110, '#bfdbfe', 28), et('lat', '🕵️ ascuns: Cu ea vei avea mulți prieteni.', 312, 230, '#fde68a', 24)];
const TRUCURI = rand([['vesel', '😁', 'copii foarte veseli'], ['cul', '🌈', 'culori vii'], ['muz', '🎵', 'muzică ce se ține minte'], ['azi', '⏰', 'doar azi!']], 150, { m: 76 });
const DETECTIV = coloanaCuv([['d1', '👤 Cine l-a făcut?'], ['d2', '🎯 Ce vrea de la mine?'], ['d3', '💬 Ce spune deschis?'], ['d4', '🕵️ Ce îmi sugerează pe ascuns?']], 70, { m: 26, bg: '#bbf7d0' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu, scutul tău în lumea ecranelor. Azi devenim detectivi de mesaje: căutăm ce ne spun reclamele și clipurile, dar și ce nu ne spun direct.', s: { obiecte: [{ k: 'lupa', e: '🕵️', x: 230, y: 150, m: 120 }, { k: 'tv', e: '📺', x: 410, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu văd multe reclame la jucării. Toate par grozave!' },
  { c: 'B', poza: 'arata', t: 'Exact asta vor ele: să pară grozave. Hai să vedem cum reușesc.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice reclamă, film sau clip are un mesaj spus, numit explicit. Este ce se spune deschis, în cuvinte. De exemplu: Cumpără noua mașinuță!', s: { obiecte: cu(MESAJE, 'exp', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dar are adesea și un mesaj ascuns, numit latent. Nu se spune în cuvinte, ci se sugerează prin imagini, muzică și zâmbete. De exemplu: Dacă ai mașinuța asta, vei avea mulți prieteni.', s: { obiecte: cu(MESAJE, 'lat', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci reclama spune un lucru, dar ne face să credem încă unul?' },
  { c: 'B', q: { text: 'Ce este mesajul explicit?', var: ['ce se spune deschis', 'ce se sugerează pe ascuns', 'muzica de fundal'], corect: 'ce se spune deschis', bine: 'Corect! Mesajul explicit se spune deschis, în cuvinte.', rau: 'Ce se sugerează pe ascuns este mesajul latent. Explicit înseamnă spus deschis.' }, s: { obiecte: MESAJE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Reclama comercială vrea să ne convingă să cumpărăm ceva. Folosește trucuri: copii foarte veseli, culori vii, o muzică ce se ține minte și cuvinte ca doar azi sau cel mai bun.', s: { obiecte: TRUCURI } },
  { c: 'B', poza: 'arata', t: 'În reclamă, jucăria pare uriașă, rapidă și strălucitoare. Acasă, poate fi mai mică și mai simplă. Reclama ne-o arată în cea mai frumoasă lumină.', s: { obiecte: [{ k: 'rec', e: '🤖', l: 'în reclamă', x: 190, y: 150, m: 140 }, { k: 'acasa', e: '🤖', l: 'acasă', x: 450, y: 180, m: 70 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ca atunci când robotul din reclamă zbura, iar al meu doar mergea!' },
  { c: 'B', q: { text: 'Într-o reclamă la suc, copiii care beau sucul râd și câștigă un concurs. Ce mesaj ascuns transmite?', var: ['că sucul te face fericit și câștigător', 'că e bine să bei apă', 'că sucul e scump'], corect: 'că sucul te face fericit și câștigător', bine: 'Bravo, ochi de detectiv! Reclama nu o spune în cuvinte, dar ne lasă să credem asta.', rau: 'Reclama nu o spune în cuvinte, dar ne lasă să credem că sucul aduce bucurie și victorii. Acesta este mesajul ascuns.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe platformele video apar clipuri cu oameni care se joacă, gătesc sau arată obiecte. Uneori, ei sunt plătiți să arate un produs. Atunci clipul este, de fapt, tot o reclamă.', s: { obiecte: [{ k: 'clip', e: '📱', x: 200, y: 150, m: 110 }, { k: 'bani', e: '🛒', l: 'tot o reclamă', x: 424, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Pe rețelele de socializare, mulți oameni arată doar momentele frumoase din viața lor. Și asta e o alegere: nu vedem tot.' },
  { c: 'B', poza: 'arata', t: 'Mai sunt și campaniile de conștientizare. Ele nu vând nimic. Vor să ne facă să ne purtăm mai bine: să economisim apa, să purtăm cască pe bicicletă, să reciclăm.', s: { obiecte: rand([['apa', '🚰', 'economisim apa'], ['casca', '⛑️', 'purtăm cască'], ['rec', '♻️', 'reciclăm']], 150, { m: 96 }) } },
  { c: 'B', q: { text: 'Ce vrea o campanie de conștientizare?', var: ['să facem ceva bun', 'să cumpărăm o jucărie', 'să stăm toată ziua la ecran'], corect: 'să facem ceva bun', bine: 'Corect! Campania de conștientizare ne îndeamnă să facem ceva bun.', rau: 'Reclama comercială vrea să vândă. Campania de conștientizare vrea să facem ceva bun.' } },
  { c: 'B', poza: 'arata', t: 'Și filmele au mesaje ascunse. Un desen animat în care prietenii se ajută ne spune, fără cuvinte, că prietenia e prețioasă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Când vezi o reclamă sau un clip, pune-ți patru întrebări de detectiv.', s: { obiecte: DETECTIV } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă îmi place foarte mult jucăria din reclamă?' },
  { c: 'B', poza: 'arata', t: 'E în regulă să-ți placă! Doar gândește-te: Chiar am nevoie de ea? Cum arată în realitate? Și vorbește cu părinții înainte să ceri ceva.', s: { obiecte: cu(DETECTIV, ['d2', 'd4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vezi o reclamă la o jucărie care pare minunată. Ce faci?', var: ['mă gândesc dacă am nevoie și vorbesc cu părinții', 'o cer imediat, plângând', 'cred tot ce spune reclama'], corect: 'mă gândesc dacă am nevoie și vorbesc cu părinții', bine: 'Perfect! Te-ai gândit ca un detectiv înainte să hotărăști.', rau: 'Reclama arată jucăria în cea mai frumoasă lumină. Ne gândim dacă avem nevoie și vorbim cu părinții.' }, s: { obiecte: DETECTIV } },
  { c: 'B', poza: 'arata', t: 'Acum fă tu o campanie de conștientizare! Desenează un afiș cu un mesaj spus, de exemplu: Închide robinetul! Apoi adaugă imagini care să sugereze mesajul ascuns: apa este prețioasă.', s: { obiecte: [et('af', '🚰 Închide robinetul!', 312, 110, '#bfdbfe', 30), { k: 'pic', e: '💧🌍', x: 312, y: 240, m: 90 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez o planetă care zâmbește când închidem robinetul!' },
  { c: 'B', q: { text: 'Ce mesaj ascuns are desenul cu planeta care zâmbește când închidem robinetul?', var: ['că, economisind apa, ajutăm natura', 'că planeta are dinți', 'că apa trebuie lăsată să curgă'], corect: 'că, economisind apa, ajutăm natura', bine: 'Bravo! Imaginea sugerează, fără cuvinte, că apa economisită ajută natura.', rau: 'Planeta care zâmbește ne sugerează că natura se bucură când economisim apa.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: orice mesaj are o parte spusă și, adesea, o parte ascunsă.', s: { obiecte: [], card: { titlu: '⭐ Mesajul spus și mesajul ascuns', randuri: ['💬 Mesajul explicit: ce se spune deschis', '🕵️ Mesajul latent: ce se sugerează prin imagini și muzică', '🛒 Reclama vrea să vândă, campania vrea să ajute', '❓ Întreb: cine, ce vrea, ce spune, ce sugerează'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Mesajul explicit se spune deschis. Mesajul latent se sugerează prin imagini și muzică.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Mesajul spus deschis se numește...', 'explicit', ['ascuns', 'latent']),
    e('Mesajul sugerat, nespus în cuvinte, se numește...', 'latent', ['explicit', 'titlu']),
    e('O reclamă comercială vrea...', 'să cumpărăm ceva', ['să ne odihnim', 'nimic'], 'Reclama comercială vrea să vândă.'),
    e('O campanie de conștientizare vrea...', 'să facem un lucru bun', ['să cumpărăm jucării', 'să ne certăm']),
    e('Jucăria din reclamă arată adesea...', 'mai spectaculos decât în realitate', ['exact la fel ca acasă', 'mai urât']),
    e('Un clip în care cineva e plătit să arate un produs este...', 'tot o reclamă', ['un documentar', 'o știre']),
    e('Care este o întrebare de detectiv?', 'Ce vrea de la mine?', ['Ce culoare are ecranul?', 'Cât e ceasul?']),
    e('Pe rețelele sociale, oamenii arată adesea...', 'doar momentele frumoase', ['toată ziua lor', 'nimic']),
    e('Înainte să ceri o jucărie văzută într-o reclamă...', 'te gândești și vorbești cu părinții', ['plângi', 'o comanzi fără să întrebi']),
  ];
}
