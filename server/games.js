'use strict';
// Catalogul jocurilor disponibile pe platformă.
const GAMES = [
  {
    id: 'tara-tara',
    title: 'Țară, țară, vrem ostași!',
    description: 'Duel pe echipe pe ecranul împărțit: doi elevi se întrec la exerciții de matematică și limba română.',
    icon: '⚔️',
    grades: [0, 1, 2, 3, 4],
    subjects: ['Matematică', 'Limba română'],
    mode: 'duel',
    url: '/games/tara-tara/index.html#tara-tara',
  },
];

const getGame = (id) => GAMES.find((g) => g.id === id) || null;

module.exports = { GAMES, getGame };
