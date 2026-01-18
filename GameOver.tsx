
import React from 'react';

interface GameOverProps {
  win?: boolean;
  onRestart: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ win, onRestart }) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 z-50">
      <h2 className={`text-6xl font-black mb-4 ${win ? 'text-yellow-400' : 'text-red-500'} drop-shadow-xl`}>
        {win ? 'YOU WIN!' : 'GAME OVER'}
      </h2>
      <p className="text-2xl text-white mb-12">
        {win ? 'مبروك! لقد فزت' : 'حاول مرة أخرى'}
      </p>

      {win && (
         <div className="w-40 h-40 bg-white rounded-full overflow-hidden border-4 border-yellow-400 mb-8">
            <img 
                src="https://i.ibb.co/zT0cwCYQ/Screenshot-20260118-175534-edit-62788318039898.png" 
                alt="Winner" 
                className="w-full h-full object-cover"
            />
         </div>
      )}

      <button 
        onClick={onRestart}
        className="px-12 py-4 bg-white hover:bg-slate-200 text-slate-900 font-bold text-2xl rounded-full shadow-lg transform hover:scale-105 transition-all"
      >
        MAIN MENU / القائمة
      </button>
    </div>
  );
};

export default GameOver;
