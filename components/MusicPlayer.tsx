
import React, { useState, useRef } from 'react';

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play blocked", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-[90]">
      <audio 
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
        loop 
      />
      
      <button 
        onClick={toggleMusic}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 scale-100 hover:scale-110 active:scale-95
          ${isPlaying ? 'bg-[#8B1E1E] text-white rotate-[360deg]' : 'bg-white text-[#8B1E1E]'}
        `}
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          {isPlaying ? (
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
          ) : (
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6zm4.5 3h-3v1h3V6z" />
          )}
        </svg>
        {isPlaying && (
          <div className="absolute inset-0 rounded-full animate-ping bg-[#8B1E1E] opacity-20 pointer-events-none"></div>
        )}
      </button>

      <button 
        onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
        className="w-14 h-14 rounded-full bg-white text-[#8B1E1E] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform border border-red-50"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </button>
    </div>
  );
};

export default MusicPlayer;
