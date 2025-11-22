import React, { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import { motion } from 'framer-motion';
import { Heart, ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-rose-100 via-pink-100 to-rose-50 dark:from-rose-950 dark:via-rose-900 dark:to-rose-950">
      <Confetti
        width={windowSize.width}
        height={windowSize.height}
        numberOfPieces={200}
        recycle={true}
        colors={['#ffb7c5', '#ff69b4', '#f43f5e', '#ffffff']}
        gravity={0.05}
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        className="z-10 text-center px-4"
      >
        <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="inline-block mb-4"
        >
            <Heart className="w-16 h-16 text-rose-500 fill-rose-500 drop-shadow-lg" />
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-rose-600 dark:text-rose-300 font-cursive mb-4 drop-shadow-sm">
          Happy Birthday JIGYASA 💖
        </h1>
        
        <p className="text-xl md:text-3xl text-rose-400 dark:text-rose-200 font-medium tracking-wide mt-4">
          From Your JIGYASAPGLU ♥
        </p>
      </motion.div>

      <motion.div 
        className="absolute bottom-10 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="text-rose-400 w-8 h-8" />
      </motion.div>
    </div>
  );
};