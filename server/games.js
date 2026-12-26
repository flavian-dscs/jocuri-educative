'use strict';
// Catalogul jocurilor disponibile pe platformă.
const SUBIECTE = [
  'Matematică',
  'Limba română',
  'Științe (Explorarea mediului)',
  'Limba engleză',
  'Istorie (a IV-a)',
  'Geografie (a IV-a)',
  'Educație civică (III–IV)',
  'Dezvoltare personală (I–II)',
  'Muzică',
  'Arte vizuale',
];
const CLASE_MICI = [0, 1, 2, 3, 4];

// Jocurile copilăriei, adaptate: toate folosesc aceeași bancă de întrebări.
const copilarie = (id, title, icon, description, extra = {}) => ({
  id,
  title,
  description,
  icon,
  grades: CLASE_MICI,
  subjects: SUBIECTE,
  mode: 'duel',
  ...extra,
  family: 'copilarie',
  url: `/games/${id}/index.html#platforma`,
});

const GAMES = [
  {
    id: 'tara-tara',
    title: 'Țară, țară, vrem ostași!',
    description: 'Duel pe echipe pe ecranul împărțit: doi elevi se întrec la exerciții din toate materiile claselor I–IV.',
    icon: '⚔️',
    grades: [0, 1, 2, 3, 4],
    subjects: SUBIECTE,
    mode: 'duel',
    url: '/games/tara-tara/index.html#tara-tara',
  },
  copilarie('sotron', 'Șotron', '👣', 'Doi elevi sar în același timp din căsuță în căsuță: fiecare răspuns corect îi duce mai aproape de Cer.'),
  copilarie('elasticul', 'Elasticul', '🤸', 'Elasticul urcă de la glezne până la gât: două răspunsuri corecte la rând trec la înălțimea următoare.'),
  copilarie('ratele-si-vanatorii', 'Rațele și vânătorii', '🦆', 'Vânătorii aruncă mingea: răspunde corect înainte să ajungă la rață! Fiecare rață are 3 vieți.'),
  copilarie('fazan', 'Fazan', '🐓', 'Pe rând, la tablă: cine greșește primește o literă. Cine strânge F-A-Z-A-N a pierdut. Cu runde de cuvinte adevărate.'),
  copilarie('x-si-0', 'X și 0', '❌', 'Alegi o căsuță și o câștigi doar dacă răspunzi corect. Prima linie de 3 câștigă.'),
  copilarie('nu-te-supara-frate', 'Nu te supăra, frate!', '🎲', 'Răspunzi corect și dai cu zarul. Poți trimite pionul celuilalt înapoi la start! Primul cu ambii pioni acasă câștigă.'),
  copilarie('sarpele', 'Șarpele', '🐍', 'Ca pe telefoanele de altădată: fiecare elev își conduce șarpele spre fructul cu răspunsul corect.'),
  copilarie('vapoare', 'Vapoare', '🚢', 'Bătălia navală pe coordonate (A–F, 1–6): tragi doar dacă răspunzi corect. Cine scufundă primul flota câștigă.'),
  copilarie('spanzuratoarea', 'Ghicește cuvântul', '🔤', 'Ghicește cuvântul literă cu literă. Indiciul este o întrebare din lecții.'),
  copilarie('tari-orase', 'Țări, orașe, ape, munți', '🗺️', 'Se alege o literă și completezi categoriile: țară, oraș, apă, munte, animal, plantă. Cine termină primul strigă STOP!', {
    subjects: ['Geografie', 'Științe', 'Limba română'],
  }),
  copilarie('statuile', 'Statuile', '🗿', 'Joc de mișcare pentru toată clasa: dansați pe muzică, apoi înghețați în poza răspunsului corect. Toți elevii prezenți primesc recompense.', {
    mode: 'clasa',
  }),
  // jocurile noi
  copilarie('quiz-arena', 'Quiz Arena', '🏟️', 'Aceeași întrebare pentru amândoi, în același timp: primul răspuns corect ia cele mai multe puncte. 10 runde.'),
  copilarie('matematica-aventurilor', 'Matematica Aventurilor', '💰', 'Doi exploratori pe drumul spre comoară: fiecare calcul corect e un pas, portalurile te duc mai departe, capcanele te trag înapoi.', {
    subjects: ['Matematică'],
  }),
  copilarie('academia-cuvintelor', 'Academia Cuvintelor', '🎓', 'Fiecare răspuns corect la limba română dezvăluie o literă din cuvântul ascuns. Cine descoperă primul 3 cuvinte?', {
    subjects: ['Limba română'],
  }),
  copilarie('escape-classroom', 'Escape Classroom', '🚪', 'Ușa clasei e încuiată cu trei lacăte! Toată clasa rezolvă împreună întrebările ca să afle codurile, contra cronometru.', {
    mode: 'clasa',
  }),
  copilarie('edu-olympics', 'Edu Olympics', '🏅', 'Trei probe olimpice, câștigate cu răspunsuri corecte: sprint, săritura în înălțime (timpul scade) și aruncarea suliței (viteza contează).'),
  copilarie('atelierul-logicii', 'Atelierul de Logică', '🤖', 'Șiruri de numere, modele, intruși și balanțe: fiecare problemă de logică rezolvată adaugă o piesă la robot.', {
    subjects: ['Matematică (logică)'],
  }),
  copilarie('pictorii-isteti', 'Pictorii isteți', '🎨', 'Fiecare răspuns corect pictează cu acuarele o bucată din desen. Cine își termină primul pictura câștigă, iar la final desenele apar mari pe ecran.'),
];

// Jocurile clasei jucate ACASĂ, în aplicația familiei: în ce moduri se pot juca
// (un joc apare acolo doar după ce a fost adaptat: singur, cu Kooli, cu familia pe același telefon, online cu un prieten).
const TOATE = ['singur', 'kooli', 'familie', 'online'];
const ACASA = {
  'x-si-0': ['kooli', 'familie', 'online'], // X și 0 nu are sens singur
  sotron: TOATE,
  elasticul: TOATE,
  'edu-olympics': TOATE,
  fazan: ['kooli', 'familie', 'online'], // joc cu adversar
  spanzuratoarea: TOATE,
  'academia-cuvintelor': TOATE,
  'nu-te-supara-frate': ['kooli', 'familie', 'online'],
  vapoare: ['kooli', 'familie', 'online'],
  'matematica-aventurilor': TOATE,
  'tari-orase': TOATE,
  'atelierul-logicii': TOATE,
  'pictorii-isteti': TOATE,
  'tara-tara': ['kooli', 'familie', 'online'], // duel: cine răspunde primul
  statuile: TOATE,
  'escape-classroom': TOATE, // cu Kooli, familia sau prietenul: în echipă
  'ratele-si-vanatorii': TOATE, sarpele: TOATE, // fiecare cu drumul lui: se joacă și singur
  'quiz-arena': ['kooli', 'familie', 'online'], // duel „cine răspunde primul”: fără Singur
};
// doar pentru testele jocurilor în lucru: JOCURI_ONLINE_TEST=sotron,fazan le face jucabile în toate modurile
if (process.env.JOCURI_ONLINE_TEST) for (const id of process.env.JOCURI_ONLINE_TEST.split(',')) ACASA[id.trim()] ||= TOATE;
// jocurile care acasă au altă pagină (Țară, țară e un pachet compilat la școală; acasă, pe motorul comun)
const URL_ACASA = { 'tara-tara': '/games/tara-tara/acasa.html' };
for (const g of GAMES) if (ACASA[g.id]) (g.acasa = ACASA[g.id]), (g.urlAcasa = URL_ACASA[g.id] || g.url.replace(/#.*$/, ''));

const getGame = (id) => GAMES.find((g) => g.id === id) || null;

module.exports = { GAMES, getGame };
