
import React from 'react';

interface LevelCompleteProps {
  onNext: () => void;
  levelNum: number;
}

const LevelComplete: React.FC<LevelCompleteProps> = ({ onNext, levelNum }) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/85 z-50 backdrop-blur-md">
      <div className="relative p-10 flex flex-col items-center bg-white/10 rounded-[3rem] border-2 border-white/20 shadow-2xl animate-in fade-in zoom-in duration-500">
        
        {/* Rounded Bubble with Image */}
        <div className="w-56 h-56 bg-white rounded-full overflow-hidden border-8 border-green-400 shadow-[0_0_30px_rgba(74,222,128,0.5)] mb-8">
          <img 
            src="https://i.ibb.co/zT0cwCYQ/Screenshot-20260118-175534-edit-62788318039898.png" 
            alt="Success" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Updated Arabic Text to "Shatoura" with emojis */}
        <div className="text-center mb-10">
          <h2 className="text-5xl font-bold text-green-400 mb-4 drop-shadow-md">ممتاز</h2>
          <h3 className="text-4xl font-bold text-white drop-shadow-sm">شطوررره🥳🥳</h3>
        </div>

        <button 
          onClick={onNext}
          className="px-12 py-4 bg-green-500 hover:bg-green-400 text-white font-bold text-2xl rounded-full shadow-[0_4px_15px_rgba(34,197,94,0.4)] transform active:scale-95 transition-all outline-none"
        >
          المستوى التالي
        </button>
      </div>
    </div>
  );
};

export default LevelComplete;
