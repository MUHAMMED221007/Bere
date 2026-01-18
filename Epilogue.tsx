
import React, { useEffect, useState, useRef } from 'react';

interface EpilogueProps {
  onFinish: () => void;
}

const Epilogue: React.FC<EpilogueProps> = ({ onFinish }) => {
  const [showDialogue, setShowDialogue] = useState(false);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [bayriX, setBayriX] = useState(0); 
  const [walking, setWalking] = useState(false);
  const [direction, setDirection] = useState(1); 
  const [choice, setChoice] = useState<'yes' | 'no' | null>(null);
  const requestRef = useRef<number>();

  const MOVE_SPEED = 0.4;
  const MEETING_POINT = 45; 

  const dialogueLines = [
    { text: "اهلا يا بيري ، شطوره عديتي كل المستويات 🥳", color: "text-yellow-400" },
    { text: "اسف اني دايقتك..", color: "text-white" },
    { text: "طول اليوم زعلان خالص😞", color: "text-white" },
    { text: "علشان كدا عملتلك اللعبه دي علشان تسليكي 👾", color: "text-blue-300" },
    { text: "ولو عجبتك اعملك واحده تانيه فكره جديد انتي قولي بس☝🏻", color: "text-green-300" },
    { text: "سوري اني دايقتك حقك عليا", color: "text-white" },
    { text: "ممكن نتكلم 🙃؟", color: "text-pink-300 font-black text-4xl" }
  ];

  const move = (dir: number) => {
    setDirection(dir);
    setWalking(true);
  };

  const stop = () => {
    setWalking(false);
  };

  const handleNextLine = () => {
    if (currentLineIndex < dialogueLines.length - 1) {
      setCurrentLineIndex(prev => prev + 1);
    }
  };

  const handleChoice = (type: 'yes' | 'no') => {
    setChoice(type);
  };

  useEffect(() => {
    const update = () => {
      if (walking && !showDialogue) {
        setBayriX((prev) => {
          const next = prev + direction * MOVE_SPEED;
          const clamped = Math.max(0, Math.min(MEETING_POINT, next));
          if (clamped >= MEETING_POINT) {
            setShowDialogue(true);
            setWalking(false);
          }
          return clamped;
        });
      }
      requestRef.current = requestAnimationFrame(update);
    };

    requestRef.current = requestAnimationFrame(update);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [walking, direction, showDialogue]);

  const preventContext = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
  };

  const CoffeeSeedMan = ({ isPortrait = false }) => (
    <div className={`relative flex flex-col items-center ${isPortrait ? 'scale-90' : 'scale-100'}`}>
      {!isPortrait && <div className="absolute -top-12 text-white font-bold text-xl whitespace-nowrap">محمد</div>}
      <div className="relative w-28 h-32 transform rotate-[-5deg]">
        <div className="w-full h-full bg-[#e3d5ca] rounded-[50%_50%_40%_60%] border-4 border-[#a38b7a] shadow-2xl relative overflow-hidden transition-colors">
          <div className="absolute top-2 left-4 w-14 h-8 bg-white/50 rounded-full blur-[4px] rotate-[-20deg]"></div>
          <div className="absolute top-[5%] left-[46%] w-2.5 h-[90%] bg-[#6b4e3d] rounded-full transform rotate-[3deg] shadow-[inset_1px_0_3px_rgba(0,0,0,0.3)]"></div>
          <div className="absolute top-10 left-4 w-5 h-5 bg-white rounded-full border border-black/10">
            <div className="absolute top-2 left-2 w-2 h-2 bg-black rounded-full"></div>
          </div>
          <div className="absolute top-10 right-4 w-5 h-5 bg-white rounded-full border border-black/10">
            <div className="absolute top-2 left-2 w-2 h-2 bg-black rounded-full"></div>
          </div>
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-8 h-3 border-b-2 border-[#6b4e3d] rounded-full"></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1a0f0a] z-50 overflow-hidden select-none" onContextMenu={preventContext}>
      <div className="absolute inset-0 bg-gradient-to-b from-[#5d4037] to-[#1a0f0a] opacity-95"></div>
      
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6">
        
        <div className="relative w-full h-80 mb-4 flex items-end justify-center">
          <div className="absolute bottom-0 w-3/4 h-1 bg-white/5 rounded-full blur-sm"></div>

          <div 
            className="absolute bottom-4 flex flex-col items-center transition-transform duration-100"
            style={{ 
              left: `${bayriX}%`,
              transform: `translateX(0) scaleX(${direction})`
            }}
          >
            <div className="text-white font-bold text-xl mb-2 whitespace-nowrap" style={{ transform: `scaleX(${direction})` }}>بيري</div>
            <div className={`w-28 h-32 bg-[#ff4d4d] rounded-t-full rounded-b-3xl relative border-4 border-white/20 shadow-lg ${walking ? 'animate-pulse' : ''}`}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 w-10 h-6 bg-green-500 rounded-full"></div>
                <div className="absolute top-10 left-8 w-3 h-3 bg-black rounded-full"></div>
                <div className="absolute top-10 right-8 w-3 h-3 bg-black rounded-full"></div>
                
                {walking && (
                  <div className="absolute -bottom-6 left-0 w-full flex justify-around">
                    <div className="w-4 h-10 bg-red-900 rounded-full animate-[bounce_0.3s_infinite]"></div>
                    <div className="w-4 h-10 bg-red-900 rounded-full animate-[bounce_0.3s_infinite_0.15s]"></div>
                  </div>
                )}
            </div>
          </div>

          <div className="absolute bottom-4 left-[70%] -translate-x-1/2">
             <CoffeeSeedMan />
          </div>
        </div>

        {showDialogue ? (
          <div className="w-full max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="bg-[#2a1b1b]/95 border-4 border-[#a38b7a] rounded-3xl p-8 shadow-[0_30px_90px_rgba(0,0,0,0.8)] backdrop-blur-lg relative min-h-[300px] flex flex-col items-center justify-between overflow-visible">
              
              <div className="absolute -top-16 -left-8 w-32 h-32 bg-[#1a0f0f] border-4 border-[#a38b7a] rounded-full flex items-center justify-center overflow-hidden shadow-2xl z-30">
                <CoffeeSeedMan isPortrait />
              </div>

              <div className="flex-grow flex flex-col items-center justify-center w-full px-6 text-center z-10 mt-4" dir="rtl">
                {choice === null ? (
                  <div key={currentLineIndex} className="animate-in fade-in slide-in-from-right-10 duration-500">
                    <p className={`${dialogueLines[currentLineIndex].color} text-4xl font-bold leading-tight drop-shadow-lg`}>
                      {dialogueLines[currentLineIndex].text}
                    </p>
                  </div>
                ) : (
                  <div key={choice} className="animate-in zoom-in duration-500 flex flex-col items-center justify-center w-full h-full">
                    {choice === 'yes' ? (
                      <p className="text-yellow-400 text-4xl font-bold leading-tight drop-shadow-lg">
                        ثانك يوو🥳🥳
                      </p>
                    ) : (
                      <p className="text-white text-4xl font-bold leading-tight drop-shadow-lg">
                        لااااااااا هي اه بس😞😞🤚🏻
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-8 w-full flex justify-center gap-6 z-20">
                {choice !== null ? (
                  <button 
                    onClick={onFinish}
                    className="px-16 py-5 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-black text-3xl rounded-full shadow-2xl transition-all transform active:scale-95 border-b-8 border-yellow-700 active:border-b-0 outline-none"
                  >
                    العودة للقائمة 🏁
                  </button>
                ) : currentLineIndex < dialogueLines.length - 1 ? (
                  <button 
                    onClick={handleNextLine}
                    className="px-14 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-2xl rounded-full border-2 border-white/20 shadow-lg active:scale-95 transition-all outline-none"
                  >
                    كملي ❯
                  </button>
                ) : (
                  <div className="flex gap-10 animate-in slide-in-from-bottom-4 duration-700">
                    <button 
                      onClick={() => handleChoice('yes')}
                      className="px-14 py-5 bg-green-500 hover:bg-green-400 text-white font-black text-4xl rounded-3xl shadow-2xl transform hover:scale-110 active:scale-95 transition-all border-b-6 border-green-700"
                    >
                      اه
                    </button>
                    <button 
                      onClick={() => handleChoice('no')}
                      className="px-14 py-5 bg-red-500 hover:bg-red-400 text-white font-black text-4xl rounded-3xl shadow-2xl transform hover:scale-110 active:scale-95 transition-all border-b-6 border-red-700"
                    >
                      لا
                    </button>
                  </div>
                )}
              </div>

              <div className="absolute bottom-2 left-6 text-white/20 text-sm font-bold">محمد</div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <p className="text-white/40 text-xl font-bold mb-8 italic animate-bounce">وصلي بيري لمحمد ليتحدثوا..</p>
            <div className="flex gap-16">
              <button 
                onTouchStart={(e) => { preventContext(e); move(-1); }} 
                onTouchEnd={stop}
                onMouseDown={() => move(-1)}
                onMouseUp={stop}
                className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center text-white text-7xl backdrop-blur-md active:bg-white/10 border border-white/10 shadow-2xl transition-all"
              >
                ←
              </button>
              <button 
                onTouchStart={(e) => { preventContext(e); move(1); }} 
                onTouchEnd={stop}
                onMouseDown={() => move(1)}
                onMouseUp={stop}
                className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center text-white text-7xl backdrop-blur-md active:bg-white/10 border border-white/10 shadow-2xl transition-all"
              >
                →
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#d7ccc8]/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-red-900/10 rounded-full blur-[120px]"></div>
    </div>
  );
};

export default Epilogue;
