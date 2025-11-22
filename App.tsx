import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Countdown } from './components/Countdown';
import { Gallery } from './components/Gallery';
import { LoveNotes, SecretLocker, WishBox, MiniGame, Letter } from './components/Interactive';
import { MusicPlayer } from './components/MusicPlayer';
import { Moon, Sun, Heart, Lock } from 'lucide-react';
import { NICKNAMES, SENDER_NAME } from './constants';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  // Check system preference on mount
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleUnlock = () => {
    setIsUnlocked(true);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      
      {/* Dark Mode Toggle */}
      <button 
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-4 right-4 z-50 p-3 rounded-full bg-white/80 dark:bg-rose-950/80 shadow-lg backdrop-blur-sm text-rose-500 dark:text-rose-200 hover:scale-110 transition-transform"
      >
        {darkMode ? <Sun size={24} /> : <Moon size={24} />}
      </button>

      {/* Music Player */}
      <MusicPlayer />

      {/* Sections */}
      <Hero />
      
      <div className="bg-white dark:bg-rose-950 transition-colors duration-500">
        
        {/* Countdown triggers unlock */}
        <Countdown onUnlock={handleUnlock} />

        <AnimatePresence>
          {isUnlocked ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 1 }}
            >
              {/* About Section */}
              <div className="py-20 px-6 text-center max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-rose-600 dark:text-rose-300 mb-6 font-cursive">About The Birthday Girl</h2>
                <div className="flex flex-wrap justify-center gap-3 mb-8">
                  {NICKNAMES.map((name) => (
                    <span key={name} className="px-4 py-2 bg-rose-100 dark:bg-rose-900 text-rose-600 dark:text-rose-200 rounded-full text-sm font-bold tracking-widest shadow-sm">
                      {name}
                    </span>
                  ))}
                </div>
                <p className="text-lg text-gray-600 dark:text-rose-100 leading-relaxed">
                  To the girl who lights up every room she enters. You are a unique blend of kindness, strength, and pure magic. 
                  Every day with you feels like a celebration. Here's to another year of you being absolutely wonderful! ✨
                </p>
              </div>

              <div className="bg-rose-50 dark:bg-rose-900/30 py-10">
                 <Gallery />
              </div>

              <LoveNotes />
              
              <div className="py-16 px-4 container mx-auto">
                 <h2 className="text-3xl font-bold text-center text-rose-600 dark:text-rose-300 mb-12 font-cursive">Fun Zone 🎈</h2>
                 <div className="grid md:grid-cols-2 gap-8 items-start">
                    <div className="space-y-8">
                        <SecretLocker />
                        <WishBox />
                    </div>
                    <div className="space-y-8">
                        <MiniGame />
                        <Letter />
                    </div>
                 </div>
              </div>

              {/* Footer */}
              <footer className="py-10 bg-rose-100 dark:bg-rose-900 text-center border-t border-rose-200 dark:border-rose-800">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-rose-600 dark:text-rose-300 font-medium">Made with</span>
                  <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
                  <span className="text-rose-600 dark:text-rose-300 font-medium">by {SENDER_NAME}</span>
                </div>
                <p className="text-rose-400 dark:text-rose-400 text-sm tracking-widest">23 • 11 • 2024</p>
              </footer>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center"
            >
              <Lock className="w-16 h-16 mx-auto text-rose-300 mb-4" />
              <p className="text-rose-400 font-medium">Surprises are locked until the special moment! 🔒</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;