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
const copilarie = (id, title, icon, description) => ({
  id,
  title,
  description,
  icon,
  grades: CLASE_MICI,
  subjects: SUBIECTE,
  mode: 'duel',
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
];

const getGame = (id) => GAMES.find((g) => g.id === id) || null;

module.exports = { GAMES, getGame };
