'use strict';
// Catalogul jocurilor disponibile pe platformă.
const GAMES = [
  {
    id: 'tara-tara',
    title: 'Țară, țară, vrem ostași!',
    description: 'Duel pe echipe pe ecranul împărțit: doi elevi se întrec la exerciții din toate materiile claselor I–IV.',
    icon: '⚔️',
    grades: [0, 1, 2, 3, 4],
    subjects: [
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
    ],
    mode: 'duel',
    url: '/games/tara-tara/index.html#tara-tara',
  },
];

const getGame = (id) => GAMES.find((g) => g.id === id) || null;

module.exports = { GAMES, getGame };
