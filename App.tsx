
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, LevelData, Vector } from './types';
import { LEVELS } from './levels';
import GameEngine from './components/GameEngine';
import Menu from './components/Menu';
import LevelComplete from './components/LevelComplete';
import GameOver from './components/GameOver';
import Epilogue from './components/Epilogue';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [lives, setLives] = useState(5);
  const [checkpoint, setCheckpoint] = useState<Vector | null>(null);

  const startGame = () => {
    setCurrentLevelIndex(0);
    setGameState(GameState.PLAYING);
    setLives(5);
    setCheckpoint(null);
  };

  const nextLevel = () => {
    if (currentLevelIndex < LEVELS.length - 1) {
      setCurrentLevelIndex(prev => prev + 1);
      setGameState(GameState.PLAYING);
      setCheckpoint(null); 
    } else {
      setGameState(GameState.EPILOGUE);
    }
  };

  const handleLevelComplete = () => {
    setGameState(GameState.LEVEL_COMPLETE);
  };

  const handleDeath = () => {
    if (lives > 1) {
      setLives(prev => prev - 1);
    } else {
      setLives(0);
      setGameState(GameState.GAME_OVER);
    }
  };

  const handleGameOver = () => {
    setLives(0);
    setGameState(GameState.GAME_OVER);
  };

  const handleRestart = () => {
    setGameState(GameState.MENU);
  };

  const onCheckpointReached = (pos: Vector) => {
    setCheckpoint(pos);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-900 select-none">
      {gameState === GameState.MENU && <Menu onStart={startGame} />}
      
      {gameState === GameState.PLAYING && (
        <GameEngine 
          key={`${currentLevelIndex}-${lives}`}
          level={LEVELS[currentLevelIndex]} 
          onComplete={handleLevelComplete}
          onGameOver={handleGameOver}
          onDeath={handleDeath}
          lives={lives}
          initialCheckpoint={checkpoint}
          onCheckpointReached={onCheckpointReached}
        />
      )}

      {gameState === GameState.LEVEL_COMPLETE && (
        <LevelComplete 
          onNext={nextLevel} 
          levelNum={currentLevelIndex + 1} 
        />
      )}

      {gameState === GameState.EPILOGUE && (
        <Epilogue onFinish={handleRestart} />
      )}

      {(gameState === GameState.GAME_OVER || gameState === GameState.GAME_WIN) && (
        <GameOver 
          win={gameState === GameState.GAME_WIN} 
          onRestart={handleRestart} 
        />
      )}
    </div>
  );
};

export default App;
