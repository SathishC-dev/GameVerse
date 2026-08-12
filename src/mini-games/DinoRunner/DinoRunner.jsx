import { useEffect, useRef, useState, useCallback } from 'react';

const WIDTH = 600;
const HEIGHT = 220;
const GROUND_Y = HEIGHT - 30;
const GRAVITY = 0.9;
const JUMP_VELOCITY = -13;

export default function DinoRunner() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem('gameverse:dino-best') || 0));
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const stateRef = useRef({
    dinoY: GROUND_Y,
    velocity: 0,
    jumping: false,
    obstacles: [],
    speed: 5,
    frame: 0,
    distance: 0,
  });

  const start = useCallback(() => {
    stateRef.current = {
      dinoY: GROUND_Y,
      velocity: 0,
      jumping: false,
      obstacles: [{ x: WIDTH, w: 16, h: 34 }],
      speed: 5,
      frame: 0,
      distance: 0,
    };
    setScore(0);
    setGameOver(false);
    setRunning(true);
  }, []);

  const jump = useCallback(() => {
    const s = stateRef.current;
    if (!s.jumping && running) {
      s.jumping = true;
      s.velocity = JUMP_VELOCITY;
    }
  }, [running]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === ' ' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!running || gameOver) start();
        else jump();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [running, gameOver, start, jump]);

  useEffect(() => {
    if (!running) return undefined;
    const ctx = canvasRef.current.getContext('2d');

    function loop() {
      const s = stateRef.current;
      s.frame += 1;
      s.distance += s.speed;
      s.speed = 5 + s.distance / 2000;

      // dino physics
      s.velocity += GRAVITY;
      s.dinoY += s.velocity;
      if (s.dinoY > GROUND_Y) {
        s.dinoY = GROUND_Y;
        s.velocity = 0;
        s.jumping = false;
      }

      // obstacles
      s.obstacles.forEach((o) => { o.x -= s.speed; });
      if (s.obstacles.length === 0 || s.obstacles[s.obstacles.length - 1].x < WIDTH - 220 - Math.random() * 160) {
        s.obstacles.push({ x: WIDTH, w: 14 + Math.random() * 12, h: 26 + Math.random() * 22 });
      }
      s.obstacles = s.obstacles.filter((o) => o.x + o.w > 0);

      // collision (dino is a 30x34 box at x=50)
      const dinoBox = { x: 50, y: s.dinoY - 34, w: 30, h: 34 };
      const collided = s.obstacles.some((o) => {
        const obBox = { x: o.x, y: GROUND_Y - o.h, w: o.w, h: o.h };
        return (
          dinoBox.x < obBox.x + obBox.w &&
          dinoBox.x + dinoBox.w > obBox.x &&
          dinoBox.y < obBox.y + obBox.h &&
          dinoBox.y + dinoBox.h > obBox.y
        );
      });

      if (collided) {
        setRunning(false);
        setGameOver(true);
        setScore((prev) => {
          setBest((b) => {
            const newBest = Math.max(b, prev);
            localStorage.setItem('gameverse:dino-best', String(newBest));
            return newBest;
          });
          return prev;
        });
        return;
      }

      if (s.frame % 6 === 0) setScore((prev) => prev + 1);

      // draw
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      ctx.strokeStyle = '#2a2a2a';
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.lineTo(WIDTH, GROUND_Y);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(50, s.dinoY - 34, 30, 34);

      ctx.fillStyle = '#f5c518';
      s.obstacles.forEach((o) => {
        ctx.fillRect(o.x, GROUND_Y - o.h, o.w, o.h);
      });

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
        onClick={() => (!running || gameOver ? start() : jump())}
      />
      {!running && (
        <button type="button" className="btn btn-primary" onClick={start}>
          {gameOver ? 'Play Again' : 'Start Game'}
        </button>
      )}
      <p className="game-instructions">Space / ↑ / tap the canvas to jump</p>
    </div>
  );
}
