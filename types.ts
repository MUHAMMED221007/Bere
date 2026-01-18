
export interface Vector {
  x: number;
  y: number;
}

export interface GameObject {
  pos: Vector;
  size: Vector;
  type: 'player' | 'platform' | 'enemy' | 'goal' | 'collectible' | 'decoration' | 'checkpoint';
  color?: string;
  isMoving?: boolean;
  moveRange?: number;
  startPos?: Vector;
  reached?: boolean;
}

export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  LEVEL_COMPLETE = 'LEVEL_COMPLETE',
  GAME_OVER = 'GAME_OVER',
  GAME_WIN = 'GAME_WIN',
  EPILOGUE = 'EPILOGUE'
}

export interface LevelData {
  id: number;
  background: string;
  platforms: GameObject[];
  enemies: GameObject[];
  goal: GameObject;
  collectibles: GameObject[];
  checkpoints?: GameObject[];
}
