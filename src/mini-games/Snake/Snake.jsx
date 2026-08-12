import { useEffect, useRef, useState, useCallback } from 'react';

const GRID = 20;
const CELL = 20;
const CANVAS_SIZE = GRID * CELL;
const TICK_MS = 110;

function randomCell(exclude) {
  let cell;
  do {
    cell = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
  } while (exclude.some((c) => c.x === cell.x && c.y === cell.y));
  return cell;
}

export default function Snake() {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem('gameverse:snake-best') || 0));
  const [gameOver, setGameOver] = useState(false);
  const [running, setRunning] = useState(false);

  const stateRef = useRef({
    snake: [{ x: 10, y: 10 }],
    dir: { x: 1, y: 0 },
    nextDir: { x: 1, y: 0 },
    food: { x: 15, y: 10 },
  });

  const resetGame = useCallback(() => {
    stateRef.current = {
      snake: [{ x: 10, y: 10 }],
      dir: { x: 1, y: 0 },
      nextDir: { x: 1, y: 0 },
      food: randomCell([{ x: 10, y: 10 }]),
    };
    setScore(0);
    setGameOver(false);
    setRunning(true);
  }, []);

  useEffect(() => {
    function handleKey(e) {
      const s = stateRef.current;
      const key = e.key;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(key)) e.preventDefault();
      if (key === ' ') {
        if (!running || gameOver) resetGame();
        return;
      }
      if (key === 'ArrowUp' && s.dir.y === 0) s.nextDir = { x: 0, y: -1 };
      if (key === 'ArrowDown' && s.dir.y === 0) s.nextDir = { x: 0, y: 1 };
      if (key === 'ArrowLeft' && s.dir.x === 0) s.nextDir = { x: -1, y: 0 };
      if (key === 'ArrowRight' && s.dir.x === 0) s.nextDir = { x: 1, y: 0 };
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [running, gameOver, resetGame]);

  useEffect(() => {
    if (!running) return undefined;
    const ctx = canvasRef.current.getContext('2d');

    const interval = setInterval(() => {
      const s = stateRef.current;
      s.dir = s.nextDir;
      const head = { x: s.snake[0].x + s.dir.x, y: s.snake[0].y + s.dir.y };

      const hitWall = head.x < 0 || head.y < 0 || head.x >= GRID || head.y >= GRID;
      const hitSelf = s.snake.some((c) => c.x === head.x && c.y === head.y);

      if (hitWall || hitSelf) {
        setRunning(false);
        setGameOver(true);
        setBest((prevBest) => {
          const newBest = Math.max(prevBest, s.snake.length - 1);
          localStorage.setItem('gameverse:snake-best', String(newBest));
          return newBest;
        });
        return;
      }

      s.snake.unshift(head);
      if (head.x === s.food.x && head.y === s.food.y) {
        s.food = randomCell(s.snake);
        setScore(s.snake.length - 1);
      } else {
        s.snake.pop();
      }

      // draw
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      ctx.fillStyle = '#f5c518';
      ctx.fillRect(s.food.x * CELL + 2, s.food.y * CELL + 2, CELL - 4, CELL - 4);

      s.snake.forEach((c, i) => {
        ctx.fillStyle = i === 0 ? '#ffffff' : '#9a9a9a';
        ctx.fillRect(c.x * CELL + 1, c.y * CELL + 1, CELL - 2, CELL - 2);
      });
    }, TICK_MS);

    return () => clearInterval(interval);
  }, [running]);

  return (
    <div className="game-stage">
      <div className="game-hud">
        <span>Score: {score}</span>
        <span>Best: {best}</span>
      </div>
      <canvas ref={canvasRef} width={CANVAS_SIZE} height={CANVAS_SIZE} />
      {!running && (
        <button type="button" className="btn btn-primary" onClick={resetGame}>
          {gameOver ? 'Play Again' : 'Start Game'}
        </button>
      )}
      <p className="game-instructions">Arrow keys to move · Space to start / restart</p>
    </div>
  );
}
