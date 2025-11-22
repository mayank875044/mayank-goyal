import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Send, Star, Heart, Mail, X } from 'lucide-react';
import { SECRET_PASSWORD, LETTER_CONTENT, LOVE_NOTES } from '../constants';
import { Wish } from '../types';

// --- Secret Locker Component ---
export const SecretLocker: React.FC = () => {
  const [input, setInput] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState(false);

  const handleUnlock = () => {
    if (input.toUpperCase() === SECRET_PASSWORD) {
      setIsUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <div className="bg-white dark:bg-rose-900 p-8 rounded-3xl shadow-xl max-w-md mx-auto text-center border border-rose-100 dark:border-rose-700">
      <div className="flex justify-center mb-4">
        {isUnlocked ? (
          <Unlock className="w-12 h-12 text-green-500" />
        ) : (
          <Lock className="w-12 h-12 text-rose-400" />
        )}
      </div>
      
      <h3 className="text-2xl font-bold text-rose-600 dark:text-rose-200 mb-4">Secret Message Locker 🔒</h3>
      
      {!isUnlocked ? (
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-rose-200">Enter the password to see a secret.</p>
          <input
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className={`w-full p-3 rounded-xl border ${error ? 'border-red-500 bg-red-50' : 'border-rose-200 bg-rose-50'} dark:bg-rose-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all`}
            placeholder="Password..."
          />
          <button
            onClick={handleUnlock}
            className="w-full py-2 bg-rose-500 text-white rounded-xl font-bold hover:bg-rose-600 transition-colors shadow-lg"
          >
            Unlock
          </button>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-rose-50 dark:bg-rose-800/50 p-4 rounded-xl">
          <p className="text-lg font-medium text-rose-800 dark:text-rose-100 italic">
            "You are the poem I never knew how to write and this life is the story I have always wanted to tell. I love you, My Khushi." 🌹
          </p>
        </motion.div>
      )}
    </div>
  );
};

// --- Wish Box Component ---
export const WishBox: React.FC = () => {
  const [wish, setWish] = useState('');
  const [wishes, setWishes] = useState<Wish[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('jigyasa_wishes');
    if (saved) setWishes(JSON.parse(saved));
  }, []);

  const addWish = () => {
    if (!wish.trim()) return;
    const newWish: Wish = { id: Date.now(), text: wish, date: new Date().toLocaleDateString() };
    const updated = [newWish, ...wishes];
    setWishes(updated);
    localStorage.setItem('jigyasa_wishes', JSON.stringify(updated));
    setWish('');
  };

  return (
    <div className="mt-12 max-w-2xl mx-auto p-6 bg-gradient-to-r from-rose-100 to-pink-100 dark:from-rose-900 dark:to-rose-950 rounded-3xl shadow-lg">
      <h3 className="text-2xl font-bold text-rose-700 dark:text-rose-200 mb-4 flex items-center justify-center gap-2">
        <Star className="fill-yellow-400 text-yellow-400" /> Make a Wish ✨
      </h3>
      <div className="flex gap-2 mb-6">
        <input 
          value={wish}
          onChange={(e) => setWish(e.target.value)}
          placeholder="Type a birthday wish..." 
          className="flex-1 p-3 rounded-xl border-none focus:ring-2 focus:ring-rose-400 dark:bg-rose-800 dark:text-white"
        />
        <button onClick={addWish} className="bg-rose-500 text-white p-3 rounded-xl hover:bg-rose-600 transition-colors">
          <Send className="w-5 h-5" />
        </button>
      </div>
      <div className="space-y-3 max-h-60 overflow-y-auto custom-scrollbar">
        {wishes.map((w) => (
          <motion.div 
            key={w.id} 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-rose-800 p-3 rounded-lg shadow-sm border-l-4 border-rose-400"
          >
            <p className="text-gray-700 dark:text-rose-100">{w.text}</p>
            <span className="text-xs text-gray-400 dark:text-rose-300">{w.date}</span>
          </motion.div>
        ))}
        {wishes.length === 0 && <p className="text-center text-gray-500 italic">No wishes yet. Be the first!</p>}
      </div>
    </div>
  );
};

// --- Mini Game ---
export const MiniGame: React.FC = () => {
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState<{id: number, x: number, y: number}[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (hearts.length < 5) {
        setHearts(prev => [...prev, {
          id: Date.now(),
          x: Math.random() * 80 + 10, // 10% to 90% width
          y: -10
        }]);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [hearts]);

  // Move hearts down
  useEffect(() => {
    const loop = setInterval(() => {
      setHearts(prev => prev.map(h => ({ ...h, y: h.y + 1 })).filter(h => h.y < 110));
    }, 50);
    return () => clearInterval(loop);
  }, []);

  const popHeart = (id: number) => {
    setScore(s => s + 1);
    setHearts(prev => prev.filter(h => h.id !== id));
  };

  return (
    <div className="relative h-64 md:h-80 bg-rose-50 dark:bg-rose-900/50 rounded-3xl overflow-hidden border-2 border-rose-200 dark:border-rose-700 cursor-crosshair mt-12 mx-auto max-w-2xl">
      <div className="absolute top-4 left-4 z-10 bg-white/80 dark:bg-rose-950/80 px-4 py-2 rounded-full backdrop-blur-sm shadow-sm">
        <span className="font-bold text-rose-600">Hearts Collected: {score}</span>
      </div>
      <div className="absolute top-4 right-4 z-10 text-xs text-rose-400">Click hearts!</div>
      
      <AnimatePresence>
        {hearts.map(h => (
          <motion.button
            key={h.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1, top: `${h.y}%`, left: `${h.x}%` }}
            exit={{ scale: 1.5, opacity: 0 }}
            onClick={() => popHeart(h.id)}
            className="absolute focus:outline-none"
            style={{ top: `${h.y}%`, left: `${h.x}%` }}
          >
            <Heart className="w-8 h-8 fill-rose-500 text-rose-600 drop-shadow-md" />
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
};

// --- Love Notes Slider ---
export const LoveNotes: React.FC = () => {
    const [index, setIndex] = useState(0);
  
    const next = () => setIndex((prev) => (prev + 1) % LOVE_NOTES.length);
    const prev = () => setIndex((prev) => (prev - 1 + LOVE_NOTES.length) % LOVE_NOTES.length);
  
    useEffect(() => {
      const timer = setInterval(next, 5000); // Auto slide
      return () => clearInterval(timer);
    }, []);
  
    return (
      <div className="relative max-w-3xl mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold text-center text-rose-600 dark:text-rose-300 mb-8 font-cursive">Love Notes 💌</h2>
        <div className="relative bg-white dark:bg-rose-800 rounded-2xl shadow-xl p-8 md:p-12 min-h-[200px] flex items-center justify-center text-center border border-rose-100 dark:border-rose-700">
          <AnimatePresence mode='wait'>
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-xl md:text-2xl font-medium text-gray-700 dark:text-rose-100 italic"
            >
              "{LOVE_NOTES[index]}"
            </motion.p>
          </AnimatePresence>
          
          <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 p-2 text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-700 rounded-full transition-colors">
            ←
          </button>
          <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-700 rounded-full transition-colors">
            →
          </button>
        </div>
        <div className="flex justify-center gap-2 mt-4">
            {LOVE_NOTES.map((_, i) => (
                <div key={i} className={`w-2 h-2 rounded-full transition-all ${i === index ? 'bg-rose-500 w-4' : 'bg-rose-200'}`} />
            ))}
        </div>
      </div>
    );
  };

// --- Letter Modal ---
export const Letter: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="flex justify-center py-10">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(true)}
                    className="group relative bg-rose-100 dark:bg-rose-900 p-8 rounded-lg shadow-xl cursor-pointer border-2 border-rose-200 dark:border-rose-700 hover:border-rose-400 transition-colors"
                >
                    <Mail className="w-16 h-16 text-rose-500 mx-auto mb-2 group-hover:animate-bounce" />
                    <span className="text-lg font-bold text-rose-700 dark:text-rose-200">Read Your Birthday Letter</span>
                    <div className="absolute -top-2 -right-2">
                        <span className="flex h-4 w-4 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-500"></span>
                        </span>
                    </div>
                </motion.button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0, rotateX: 90 }}
                            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            className="bg-[#fff0f5] dark:bg-rose-950 w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-xl shadow-2xl relative border-8 border-double border-rose-300"
                        >
                            <button 
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 p-2 bg-rose-200 rounded-full hover:bg-rose-300 transition-colors text-rose-800"
                            >
                                <X className="w-5 h-5" />
                            </button>
                            
                            <div className="p-8 md:p-12">
                                <div className="border-b-2 border-rose-200 pb-4 mb-6 text-center">
                                    <Heart className="w-8 h-8 text-rose-500 mx-auto mb-2 fill-rose-500" />
                                    <h2 className="text-2xl font-cursive font-bold text-rose-700 dark:text-rose-300">A Letter for Jigyasa</h2>
                                </div>
                                <div className="prose prose-rose dark:prose-invert max-w-none whitespace-pre-line leading-relaxed font-sans text-lg text-gray-700 dark:text-rose-100">
                                    {LETTER_CONTENT}
                                </div>
                                <div className="mt-8 text-center">
                                    <span className="text-3xl">💋</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};
