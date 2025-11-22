import React, { useState, useRef } from 'react';
import { Music, Pause, Play, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <motion.div 
      className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <audio ref={audioRef} loop>
        {/* Using a royalty-free generic chill beat placeholder */}
        <source src="https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3" type="audio/mpeg" />
      </audio>

      <div className="bg-white/90 dark:bg-rose-950/90 backdrop-blur-md p-3 rounded-full shadow-2xl border border-rose-200 dark:border-rose-700 flex items-center gap-3 pr-5">
        <button 
          onClick={togglePlay}
          className={`p-3 rounded-full transition-all duration-300 ${isPlaying ? 'bg-rose-500 text-white animate-spin-slow' : 'bg-rose-100 text-rose-500 dark:bg-rose-900'}`}
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
        </button>
        
        <div className="hidden md:block">
          <p className="text-xs font-bold text-rose-800 dark:text-rose-200">Birthday Lo-Fi</p>
          <div className="flex items-center gap-1">
            <div className={`w-1 h-3 bg-rose-400 rounded-full ${isPlaying ? 'animate-pulse' : ''}`} style={{ animationDelay: '0.1s' }}></div>
            <div className={`w-1 h-5 bg-rose-500 rounded-full ${isPlaying ? 'animate-pulse' : ''}`} style={{ animationDelay: '0.2s' }}></div>
            <div className={`w-1 h-2 bg-rose-400 rounded-full ${isPlaying ? 'animate-pulse' : ''}`} style={{ animationDelay: '0.3s' }}></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};