
import React from 'react';

interface MenuProps {
  onStart: () => void;
}

const Menu: React.FC<MenuProps> = ({ onStart }) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-green-400 to-blue-500 z-50">
      {/* Arabic title as the primary heading */}
      <h1 className="text-7xl font-black text-white mb-12 drop-shadow-xl text-center">
        مغامرة بيري
      </h1>
      
      <div className="w-48 h-48 bg-red-500 rounded-full relative mb-16 shadow-2xl flex items-center justify-center border-4 border-white/20">
         {/* Stationary Strawberry visualization */}
         <div className="absolute -top-6 w-16 h-16 bg-green-500" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
         <span className="text-white font-bold text-3xl drop-shadow-md">بيري</span>
      </div>

      <button 
        onClick={onStart}
        className="px-16 py-6 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold text-4xl rounded-full shadow-2xl transform active:scale-95 transition-all outline-none border-b-8 border-yellow-600 active:border-b-0"
      >
        ابدأ
      </button>

      <div className="mt-16 text-white/90 text-center font-bold text-lg">
        <p className="drop-shadow-sm">استخدم الأزرار للتحرك والقفز</p>
      </div>
    </div>
  );
};

export default Menu;
