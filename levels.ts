
import { LevelData, Vector } from './types';

const createPlatform = (x: number, y: number, w: number, h: number): any => ({
  pos: { x, y },
  size: { x: w, y: h },
  type: 'platform'
});

const createEnemy = (x: number, y: number, range: number): any => ({
  pos: { x, y },
  size: { x: 40, y: 40 },
  type: 'enemy',
  isMoving: true,
  moveRange: range, 
  startPos: { x, y }
});

const createCheckpoint = (x: number, y: number): any => ({
  pos: { x, y },
  size: { x: 40, y: 80 },
  type: 'checkpoint',
  reached: false
});

export const LEVELS: LevelData[] = [
  // Level 1: The Green Forest
  {
    id: 1,
    background: '#8fb485',
    platforms: [
      createPlatform(0, 500, 800, 100),
      createPlatform(200, 350, 150, 20),
      createPlatform(450, 250, 150, 20),
      createPlatform(700, 150, 200, 20),
      createPlatform(1000, 300, 150, 20),
      createPlatform(1300, 450, 400, 150),
    ],
    enemies: [
      createEnemy(450, 210, 140),
      createEnemy(1400, 410, 120),
    ],
    checkpoints: [
      createCheckpoint(750, 70),
    ],
    goal: { pos: { x: 1550, y: 350 }, size: { x: 60, y: 100 }, type: 'goal' },
    collectibles: []
  },
  // Level 2: The Vertical Ascent (Lowered features)
  {
    id: 2,
    background: '#6a9d7c',
    platforms: [
      createPlatform(0, 750, 300, 50),
      createPlatform(350, 650, 100, 20),
      createPlatform(150, 550, 100, 20),
      createPlatform(350, 450, 100, 20),
      createPlatform(150, 350, 100, 20),
      createPlatform(400, 250, 400, 20),
    ],
    enemies: [
      createEnemy(450, 210, 200),
    ],
    checkpoints: [
      createCheckpoint(350, 400),
    ],
    goal: { pos: { x: 700, y: 150 }, size: { x: 60, y: 100 }, type: 'goal' },
    collectibles: []
  },
  // Level 3: Moving Clouds
  {
    id: 3,
    background: '#add8e6',
    platforms: [
      createPlatform(0, 500, 200, 100),
      { pos: { x: 300, y: 400 }, size: { x: 150, y: 20 }, type: 'platform', isMoving: true, moveRange: 150, startPos: { x: 300, y: 400 } },
      { pos: { x: 700, y: 300 }, size: { x: 150, y: 20 }, type: 'platform', isMoving: true, moveRange: 100, startPos: { x: 700, y: 300 } },
      createPlatform(1100, 200, 300, 20),
    ],
    enemies: [
      createEnemy(1150, 160, 100),
    ],
    checkpoints: [
      createCheckpoint(700, 220),
    ],
    goal: { pos: { x: 1350, y: 100 }, size: { x: 60, y: 100 }, type: 'goal' },
    collectibles: []
  },
  // Level 4: Deep Caverns
  {
    id: 4,
    background: '#4a3d33',
    platforms: [
      createPlatform(0, 500, 1000, 100),
      createPlatform(200, 350, 50, 150),
      createPlatform(350, 200, 500, 20),
      createPlatform(500, 100, 20, 100),
      createPlatform(900, 400, 200, 20),
      createPlatform(1200, 300, 200, 20),
      createPlatform(1500, 200, 300, 400),
    ],
    enemies: [
      createEnemy(400, 160, 120),
      createEnemy(900, 360, 100),
    ],
    checkpoints: [
      createCheckpoint(900, 320),
    ],
    goal: { pos: { x: 1700, y: 100 }, size: { x: 60, y: 100 }, type: 'goal' },
    collectibles: []
  },
  // Level 5: The Floating Islands
  {
    id: 5,
    background: '#77aaff',
    platforms: [
      createPlatform(0, 500, 150, 50),
      createPlatform(300, 400, 100, 20),
      createPlatform(500, 300, 100, 20),
      createPlatform(700, 200, 100, 20),
      createPlatform(900, 300, 100, 20),
      createPlatform(1100, 400, 100, 20),
      createPlatform(1400, 350, 400, 250),
    ],
    enemies: [
      createEnemy(500, 260, 80),
      createEnemy(900, 260, 80),
      createEnemy(1450, 310, 150),
    ],
    checkpoints: [
      createCheckpoint(700, 120),
    ],
    goal: { pos: { x: 1700, y: 250 }, size: { x: 60, y: 100 }, type: 'goal' },
    collectibles: []
  }
];
