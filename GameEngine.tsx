
import React, { useEffect, useRef, useState } from 'react';
import { LevelData, Vector, GameObject } from '../types';

interface GameEngineProps {
  level: LevelData;
  onComplete: () => void;
  onGameOver: () => void;
  onDeath: () => void;
  lives: number;
  initialCheckpoint: Vector | null;
  onCheckpointReached: (pos: Vector) => void;
}

const SEED_OFFSETS = [
  { x: 12, y: 15 }, { x: 28, y: 18 }, { x: 15, y: 32 }, { x: 25, y: 35 }
];

const GameEngine: React.FC<GameEngineProps> = ({ 
  level, 
  onComplete, 
  onGameOver, 
  onDeath, 
  lives, 
  initialCheckpoint,
  onCheckpointReached 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>();
  
  const levelWidth = Math.max(
    ...level.platforms.map(pl => pl.pos.x + pl.size.x),
    level.goal.pos.x + level.goal.size.x
  );

  const spawnPos = initialCheckpoint || { x: 50, y: level.platforms[0].pos.y - 60 };

  const player = useRef({
    pos: { ...spawnPos },
    vel: { x: 0, y: 0 },
    size: { x: 40, y: 50 },
    isGrounded: false,
    facing: 1
  });

  const keys = useRef<{ [key: string]: boolean }>({});
  const camera = useRef({ x: 0, y: 0 });
  const enemies = useRef(level.enemies.map(e => ({ ...e, currentPos: { ...e.pos }, dir: 1 })));
  const platforms = useRef(level.platforms.map(p => ({ ...p, currentPos: { ...p.pos }, dir: 1 })));
  const checkpoints = useRef(level.checkpoints?.map(c => ({ ...c })) || []);

  const GRAVITY = 0.85; 
  const JUMP_STRENGTH = -19; 
  const SPEED = 7.5; 
  const FRICTION = 0.85; 

  const update = () => {
    const p = player.current;

    if (keys.current['ArrowLeft'] || keys.current['KeyA'] || keys.current['left']) {
      p.vel.x = -SPEED;
      p.facing = -1;
    } else if (keys.current['ArrowRight'] || keys.current['KeyD'] || keys.current['right']) {
      p.vel.x = SPEED;
      p.facing = 1;
    } else {
      p.vel.x *= FRICTION;
      if (Math.abs(p.vel.x) < 0.1) p.vel.x = 0;
    }

    if ((keys.current['ArrowUp'] || keys.current['KeyW'] || keys.current['Space'] || keys.current['up']) && p.isGrounded) {
      p.vel.y = JUMP_STRENGTH;
      p.isGrounded = false;
    }

    p.vel.y += GRAVITY;
    p.pos.x += p.vel.x;
    p.pos.y += p.vel.y;

    if (p.pos.x < 0) p.pos.x = 0;
    if (p.pos.x > levelWidth - p.size.x) p.pos.x = levelWidth - p.size.x;

    camera.current.x = p.pos.x - window.innerWidth / 2;
    if (camera.current.x < 0) camera.current.x = 0;

    p.isGrounded = false;
    platforms.current.forEach(plat => {
      if (plat.isMoving && plat.startPos && plat.moveRange) {
        plat.currentPos.x += plat.dir * 1.5;
        if (Math.abs(plat.currentPos.x - plat.startPos.x) > plat.moveRange) {
          plat.dir *= -1;
        }
      } else {
        plat.currentPos = plat.pos;
      }

      if (
        p.pos.x < plat.currentPos.x + plat.size.x &&
        p.pos.x + p.size.x > plat.currentPos.x &&
        p.pos.y + p.size.y > plat.currentPos.y &&
        p.pos.y + p.size.y < plat.currentPos.y + plat.size.y + 20 &&
        p.vel.y >= 0
      ) {
        p.pos.y = plat.currentPos.y - p.size.y;
        p.vel.y = 0;
        p.isGrounded = true;
        if (plat.isMoving) p.pos.x += plat.dir * 1.5;
      }
    });

    checkpoints.current.forEach(cp => {
      if (!cp.reached && 
        p.pos.x < cp.pos.x + cp.size.x &&
        p.pos.x + p.size.x > cp.pos.x &&
        p.pos.y < cp.pos.y + cp.size.y &&
        p.pos.y + p.size.y > cp.pos.y
      ) {
        cp.reached = true;
        onCheckpointReached({ ...cp.pos });
      }
    });

    enemies.current.forEach(enemy => {
      if (enemy.isMoving && enemy.startPos && enemy.moveRange) {
        enemy.currentPos.x += enemy.dir * 0.9; 
        if (Math.abs(enemy.currentPos.x - enemy.startPos.x) > (enemy.moveRange / 2)) {
          enemy.dir *= -1;
        }
      }

      if (
        p.pos.x < enemy.currentPos.x + enemy.size.x &&
        p.pos.x + p.size.x > enemy.currentPos.x &&
        p.pos.y < enemy.currentPos.y + enemy.size.y &&
        p.pos.y + p.size.y > enemy.currentPos.y
      ) {
        if (p.vel.y > 0 && p.pos.y + p.size.y < enemy.currentPos.y + 30) {
          enemies.current = enemies.current.filter(e => e !== enemy);
          p.vel.y = JUMP_STRENGTH / 1.5;
        } else {
          onDeath();
        }
      }
    });

    const g = level.goal;
    if (
      p.pos.x < g.pos.x + g.size.x &&
      p.pos.x + p.size.x > g.pos.x &&
      p.pos.y < g.pos.y + g.size.y &&
      p.pos.y + p.size.y > g.pos.y
    ) {
      onComplete();
    }

    if (p.pos.y > 1000) {
      onDeath();
    }
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.fillStyle = level.background;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    ctx.save();
    ctx.translate(-camera.current.x, -camera.current.y);

    ctx.fillStyle = '#facc15';
    ctx.fillRect(level.goal.pos.x, level.goal.pos.y, level.goal.size.x, level.goal.size.y);
    ctx.strokeStyle = '#854d0e';
    ctx.lineWidth = 4;
    ctx.strokeRect(level.goal.pos.x, level.goal.pos.y, level.goal.size.x, level.goal.size.y);

    platforms.current.forEach(plat => {
      ctx.fillStyle = '#5c4033';
      ctx.fillRect(plat.currentPos.x, plat.currentPos.y, plat.size.x, plat.size.y);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(plat.currentPos.x, plat.currentPos.y, plat.size.x, 10);
    });

    checkpoints.current.forEach(cp => {
      ctx.fillStyle = cp.reached ? '#22c55e' : '#666';
      ctx.fillRect(cp.pos.x, cp.pos.y, 5, cp.size.y);
      ctx.fillStyle = cp.reached ? '#22c55e' : '#ef4444';
      ctx.beginPath();
      ctx.moveTo(cp.pos.x + 5, cp.pos.y);
      ctx.lineTo(cp.pos.x + 35, cp.pos.y + 15);
      ctx.lineTo(cp.pos.x + 5, cp.pos.y + 30);
      ctx.closePath();
      ctx.fill();
    });

    enemies.current.forEach(enemy => {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(enemy.currentPos.x + enemy.size.x/2, enemy.currentPos.y + enemy.size.y/2, enemy.size.x/2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'white';
      ctx.fillRect(enemy.currentPos.x + 10, enemy.currentPos.y + 10, 5, 5);
      ctx.fillRect(enemy.currentPos.x + 25, enemy.currentPos.y + 10, 5, 5);
    });

    const p = player.current;
    
    // Draw Legs
    if (Math.abs(p.vel.x) > 0.1) {
      const legOffset = Math.sin(Date.now() / 60) * 10;
      ctx.fillStyle = '#800000';
      ctx.fillRect(p.pos.x + 10, p.pos.y + 40 + (legOffset > 0 ? 0 : 5), 6, 12);
      ctx.fillRect(p.pos.x + 24, p.pos.y + 40 + (legOffset > 0 ? 5 : 0), 6, 12);
    } else {
      ctx.fillStyle = '#800000';
      ctx.fillRect(p.pos.x + 10, p.pos.y + 45, 6, 10);
      ctx.fillRect(p.pos.x + 24, p.pos.y + 45, 6, 10);
    }

    ctx.fillStyle = '#ff4d4d';
    ctx.beginPath();
    ctx.moveTo(p.pos.x + 20, p.pos.y + 50);
    ctx.bezierCurveTo(p.pos.x - 5, p.pos.y + 35, p.pos.x - 5, p.pos.y + 5, p.pos.x + 20, p.pos.y + 10);
    ctx.bezierCurveTo(p.pos.x + 45, p.pos.y + 5, p.pos.x + 45, p.pos.y + 35, p.pos.x + 20, p.pos.y + 50);
    ctx.fill();

    ctx.fillStyle = '#ffe066';
    SEED_OFFSETS.forEach(offset => {
      ctx.fillRect(p.pos.x + offset.x, p.pos.y + offset.y, 2, 3);
    });

    ctx.fillStyle = '#2ecc71';
    ctx.beginPath();
    ctx.moveTo(p.pos.x + 20, p.pos.y + 10);
    ctx.lineTo(p.pos.x + 10, p.pos.y);
    ctx.lineTo(p.pos.x + 30, p.pos.y);
    ctx.fill();

    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.arc(p.pos.x + 15, p.pos.y + 25, 3, 0, Math.PI * 2);
    ctx.arc(p.pos.x + 25, p.pos.y + 25, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'white';
    ctx.font = 'bold 24px Cairo'; 
    ctx.textAlign = 'center';
    ctx.fillText('بيري', p.pos.x + 20, p.pos.y - 25); 

    ctx.restore();
  };

  const loop = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        update();
        draw(ctx);
      }
    }
    requestRef.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => (keys.current[e.code] = true);
    const handleKeyUp = (e: KeyboardEvent) => (keys.current[e.code] = false);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    requestRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  useEffect(() => {
    const resize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const preventContext = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
  };

  return (
    <div className="w-full h-full relative overflow-hidden" onContextMenu={preventContext}>
      <canvas ref={canvasRef} />
      
      <div className="absolute top-4 right-4 flex gap-2 bg-black/30 px-4 py-2 rounded-full">
        {[...Array(lives)].map((_, i) => (
          <span key={i} className="text-red-500 text-2xl">🍓</span>
        ))}
      </div>

      <div className="absolute bottom-8 left-8 flex gap-6 pointer-events-auto">
        <button 
          onContextMenu={preventContext}
          onTouchStart={(e) => { preventContext(e); keys.current['left'] = true; }} 
          onTouchEnd={() => (keys.current['left'] = false)}
          className="w-24 h-24 bg-white/40 rounded-full flex items-center justify-center text-white text-5xl font-bold backdrop-blur-md active:bg-white/60 select-none outline-none shadow-2xl border-2 border-white/20"
        >
          ←
        </button>
        <button 
          onContextMenu={preventContext}
          onTouchStart={(e) => { preventContext(e); keys.current['right'] = true; }} 
          onTouchEnd={() => (keys.current['right'] = false)}
          className="w-24 h-24 bg-white/40 rounded-full flex items-center justify-center text-white text-5xl font-bold backdrop-blur-md active:bg-white/60 select-none outline-none shadow-2xl border-2 border-white/20"
        >
          →
        </button>
      </div>

      <div className="absolute bottom-8 right-8 pointer-events-auto">
        <button 
          onContextMenu={preventContext}
          onTouchStart={(e) => { preventContext(e); keys.current['up'] = true; }} 
          onTouchEnd={() => (keys.current['up'] = false)}
          className="w-28 h-28 bg-white/40 rounded-full flex items-center justify-center text-white text-6xl font-bold backdrop-blur-md active:bg-white/60 select-none outline-none shadow-2xl border-4 border-white/30"
        >
          ↑
        </button>
      </div>

      <div className="absolute top-4 left-4 text-white font-bold text-xl drop-shadow-lg bg-black/20 px-4 py-2 rounded-full">
        المستوى {level.id}
      </div>
    </div>
  );
};

export default GameEngine;
