import { useEffect, useRef, useState, useCallback } from 'react';

const WIDTH = 400;
const HEIGHT = 500;
const GRAVITY = 0.45;
const FLAP_VELOCITY = -7.5;
const BIRD_X = 80;
const BIRD_SIZE = 22;
const PIPE_WIDTH = 52;
const PIPE_GAP = 150;
const PIPE_SPEED = 2.6;

export default function FlappyBird() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem('gameverse:flappy-best') || 0));
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const stateRef = useRef({
    birdY: HEIGHT / 2,
    velocity: 0,
    pipes: [],
    frame: 0,
  });

  const start = useCallback(() => {
    stateRef.current = {
      birdY: HEIGHT / 2,
      velocity: 0,
      pipes: [{ x: WIDTH + 40, gapY: 180, scored: false }],
      frame: 0,
    };
    setScore(0);
    setGameOver(false);
    setRunning(true);
  }, []);

  const flap = useCallback(() => {
    if (running) stateRef.current.velocity = FLAP_VELOCITY;
  }, [running]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === ' ') {
        e.preventDefault();
        if (!running || gameOver) start();
        else flap();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [running, gameOver, start, flap]);

  useEffect(() => {
    if (!running) return undefined;
    const ctx = canvasRef.current.getContext('2d');

    function loop() {
      const s = stateRef.current;
      s.frame += 1;
      s.velocity += GRAVITY;
      s.birdY += s.velocity;

      if (s.frame % 90 === 0) {
        const gapY = 60 + Math.random() * (HEIGHT - 60 - PIPE_GAP - 60);
        s.pipes.push({ x: WIDTH + PIPE_WIDTH, gapY, scored: false });
      }

      s.pipes.forEach((p) => { p.x -= PIPE_SPEED; });
      s.pipes = s.pipes.filter((p) => p.x + PIPE_WIDTH > 0);

      let hit = s.birdY - BIRD_SIZE / 2 < 0 || s.birdY + BIRD_SIZE / 2 > HEIGHT;

      s.pipes.forEach((p) => {
        if (!p.scored && p.x + PIPE_WIDTH < BIRD_X) {
          p.scored = true;
          setScore((prev) => prev + 1);
        }
        const birdLeft = BIRD_X - BIRD_SIZE / 2;
        const birdRight = BIRD_X + BIRD_SIZE / 2;
        const birdTop = s.birdY - BIRD_SIZE / 2;
        const birdBottom = s.birdY + BIRD_SIZE / 2;
        const overlapsX = birdRight > p.x && birdLeft < p.x + PIPE_WIDTH;
        if (overlapsX) {
          const throughGap = birdTop > p.gapY && birdBottom < p.gapY + PIPE_GAP;
          if (!throughGap) hit = true;
        }
      });

      if (hit) {
        setRunning(false);
        setGameOver(true);
        setScore((prev) => {
          setBest((b) => {
            const newBest = Math.max(b, prev);
            localStorage.setItem('gameverse:flappy-best', String(newBest));
            return newBest;
          });
          return prev;
        });
        return;
      }

      // draw
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      ctx.fillStyle = '#2a2a2a';
      s.pipes.forEach((p) => {
        ctx.fillRect(p.x, 0, PIPE_WIDTH, p.gapY);
        ctx.fillRect(p.x, p.gapY + PIPE_GAP, PIPE_WIDTH, HEIGHT - (p.gapY + PIPE_GAP));
      });

      ctx.fillStyle = '#f5c518';
      ctx.beginPath();
      ctx.arc(BIRD_X, s.birdY, BIRD_SIZE / 2, 0, Math.PI * 2);
      ctx.fill();

      rafRef.current = requestAnimationFrame(loop);
    }

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [running]);

  return (
    <div className="game-stage">
      <div className="game-hud">
        <span>Score: {score}</span>
        <span>Best: {best}</span>
      </div>
      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        onClick={() => (!running || gameOver ? start() : flap())}
      />
      {!running && (
        <button type="button" className="btn btn-primary" onClick={start}>
          {gameOver ? 'Play Again' : 'Start Game'}
        </button>
      )}
      <p className="game-instructions">Space / tap the canvas to flap</p>
    </div>
  );
}
