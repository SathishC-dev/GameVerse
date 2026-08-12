import { useState } from 'react';

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function getWinner(board) {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0 });

  const winner = getWinner(board);
  const isDraw = !winner && board.every(Boolean);

  function handleClick(i) {
    if (board[i] || winner) return;
    const next = board.slice();
    next[i] = xIsNext ? 'X' : 'O';
    setBoard(next);
    setXIsNext(!xIsNext);

    const w = getWinner(next);
    if (w) setScores((s) => ({ ...s, [w]: s[w] + 1 }));
  }

  function reset() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  }

  let status;
  if (winner) status = `${winner} wins!`;
  else if (isDraw) status = "It's a draw";
  else status = `${xIsNext ? 'X' : 'O'}'s turn`;

  return (
    <div className="game-stage">
      <div className="game-hud">
        <span>X: {scores.X}</span>
        <span>O: {scores.O}</span>
      </div>
      <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', letterSpacing: '0.02em', textTransform: 'uppercase' }}>
        {status}
      </p>
      <div className="ttt-board">
        {board.map((cell, i) => (
          <button
            type="button"
            key={i}
            className="ttt-cell"
            onClick={() => handleClick(i)}
            disabled={Boolean(cell) || Boolean(winner)}
            aria-label={`Cell ${i + 1}`}
          >
            {cell}
          </button>
        ))}
      </div>
      <button type="button" className="btn btn-secondary" onClick={reset}>Reset Board</button>
      <p className="game-instructions">Click a cell to place your mark. Scores persist until the page reloads.</p>
    </div>
  );
}
