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
  copilarie('sotron', 'Șotron', '🪨', 'Doi elevi sar în același timp din căsuță în căsuță: fiecare răspuns corect îi duce mai aproape de Cer.'),
  copilarie('elasticul', 'Elasticul', '🤸', 'Elasticul urcă de la glezne până la gât: două răspunsuri corecte la rând trec la înălțimea următoare.'),
  copilarie('ratele-si-vanatorii', 'Rațele și vânătorii', '🦆', 'Vânătorii aruncă mingea: răspunde corect înainte să ajungă la rață! Fiecare rață are 3 vieți.'),
  copilarie('fazan', 'Fazan', '🦚', 'Pe rând, la tablă: cine greșește primește o literă. Cine strânge F-A-Z-A-N a pierdut. Cu runde de cuvinte adevărate.'),
  copilarie('x-si-0', 'X și 0', '❌', 'Alegi o căsuță și o câștigi doar dacă răspunzi corect. Prima linie de 3 câștigă.'),
  copilarie('nu-te-supara-frate', 'Nu te supăra, frate!', '🎲', 'Răspunzi corect și dai cu zarul. Poți trimite pionul celuilalt înapoi la start! Primul cu ambii pioni acasă câștigă.'),
  copilarie('sarpele', 'Șarpele', '🐍', 'Ca pe telefoanele de altădată: fiecare elev își conduce șarpele spre fructul cu răspunsul corect.'),
  copilarie('vapoare', 'Vapoare', '🚢', 'Bătălia navală pe coordonate (A–F, 1–6): tragi doar dacă răspunzi corect. Cine scufundă primul flota câștigă.'),
  copilarie('spanzuratoarea', 'Spânzurătoarea', '🔤', 'Ghicește cuvântul literă cu literă. Indiciul este o întrebare din lecții.'),
  copilarie('tari-orase', 'Țări, orașe, ape, munți', '🗺️', 'Se alege o literă și completezi categoriile: țară, oraș, apă, munte, animal, plantă. Cine termină primul strigă STOP!', {
    subjects: ['Geografie', 'Științe', 'Limba română'],
  }),
  copilarie('statuile', 'Statuile', '🗿', 'Joc de mișcare pentru toată clasa: dansați pe muzică, apoi înghețați în poza răspunsului corect. Toți elevii prezenți primesc recompense.', {
    mode: 'clasa',
  }),
];

const getGame = (id) => GAMES.find((g) => g.id === id) || null;

module.exports = { GAMES, getGame };
