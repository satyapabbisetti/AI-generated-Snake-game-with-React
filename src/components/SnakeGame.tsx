import { useEffect, useRef, useState, useCallback } from 'react';
import { Trophy, RefreshCcw } from 'lucide-react';
import { Direction, Point } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 150;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [highScore, setHighScore] = useState(0);
  
  const moveSnake = useCallback(() => {
    if (isGameOver) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver]);

  const generateFood = (currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some((s) => s.x === newFood?.x && s.y === newFood?.y)) break;
    }
    setFood(newFood);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear board
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (subtle)
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cellSize, 0);
        ctx.lineTo(i * cellSize, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * cellSize);
        ctx.lineTo(canvas.width, i * cellSize);
        ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? '#ff00ff' : '#aa00aa';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#ff00ff';
      ctx.fillRect(segment.x * cellSize + 2, segment.y * cellSize + 2, cellSize - 4, cellSize - 4);
    });

    // Draw food
    ctx.fillStyle = '#00ffff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#00ffff';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 2 - 4,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Reset shadow
    ctx.shadowBlur = 0;
  }, [snake, food]);

  const resetGame = () => {
    if (score > highScore) setHighScore(score);
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    generateFood(INITIAL_SNAKE);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-12 text-mono">
        <div className="flex flex-col items-center">
            <span className="text-[10px] text-pink-400 uppercase tracking-tighter">Current Score</span>
            <span className="text-3xl font-bold neon-text-pink">{score}</span>
        </div>
        <div className="flex flex-col items-center">
            <span className="text-[10px] text-cyan-400 uppercase tracking-tighter">High Score</span>
            <span className="text-3xl font-bold neon-text-cyan">{highScore}</span>
        </div>
      </div>

      <div className="relative glass p-2 rounded-xl transition-all duration-500 neon-border-pink">
        <canvas 
          ref={canvasRef} 
          width={400} 
          height={400} 
          className="rounded-lg bg-black"
        />
        
        {isGameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 rounded-xl backdrop-blur-sm">
            <Trophy className="text-pink-400 w-16 h-16 mb-4 drop-shadow-[0_0_15px_rgba(255,0,255,0.8)]" />
            <h2 className="text-4xl font-extrabold text-white mb-2 neon-text-pink">GAME OVER</h2>
            <p className="text-gray-400 mb-6 uppercase tracking-widest font-mono">Final Score: {score}</p>
            <button 
              onClick={resetGame}
              className="px-8 py-3 bg-pink-500 text-white rounded-full font-bold hover:bg-pink-400 transition-all flex items-center gap-2 group"
            >
              <RefreshCcw className="group-hover:rotate-180 transition-transform duration-500" />
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 opacity-30 md:opacity-100">
        <div />
        <button onClick={() => direction !== 'DOWN' && setDirection('UP')} className="p-3 glass rounded-lg hover:text-pink-400 bg-white/5 active:scale-95 transition-all">↑</button>
        <div />
        <button onClick={() => direction !== 'RIGHT' && setDirection('LEFT')} className="p-3 glass rounded-lg hover:text-pink-400 bg-white/5 active:scale-95 transition-all">←</button>
        <button onClick={() => direction !== 'UP' && setDirection('DOWN')} className="p-3 glass rounded-lg hover:text-pink-400 bg-white/5 active:scale-95 transition-all">↓</button>
        <button onClick={() => direction !== 'LEFT' && setDirection('RIGHT')} className="p-3 glass rounded-lg hover:text-pink-400 bg-white/5 active:scale-95 transition-all">→</button>
      </div>
    </div>
  );
}
