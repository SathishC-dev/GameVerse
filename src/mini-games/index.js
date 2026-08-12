import Snake from './Snake/Snake';
import TicTacToe from './TicTacToe/TicTacToe';
import DinoRunner from './DinoRunner/DinoRunner';
import FlappyBird from './FlappyBird/FlappyBird';

export const MINI_GAMES = [
  {
    slug: 'snake',
    title: 'Snake',
    path: '/play-zone/snake',
    emoji: '🐍',
    description: 'Classic grid snake. Eat, grow, don\u2019t hit yourself.',
    Component: Snake,
  },
  {
    slug: 'tic-tac-toe',
    title: 'Tic Tac Toe',
    path: '/play-zone/tic-tac-toe',
    emoji: '✕○',
    description: 'Two-player local tic-tac-toe on a 3×3 grid.',
    Component: TicTacToe,
  },
  {
    slug: 'dino-runner',
    title: 'Dino Runner',
    path: '/play-zone/dino-runner',
    emoji: '🦖',
    description: 'Jump the cactus. Speed ramps up the longer you survive.',
    Component: DinoRunner,
  },
  {
    slug: 'flappy-bird',
    title: 'Flappy Bird',
    path: '/play-zone/flappy-bird',
    emoji: '🐦',
    description: 'Tap or press space to flap through the gaps.',
    Component: FlappyBird,
  },
];

export function getMiniGame(slug) {
  return MINI_GAMES.find((g) => g.slug === slug);
}
