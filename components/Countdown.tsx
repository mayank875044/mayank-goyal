import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift } from 'lucide-react';

interface CountdownProps {
  onUnlock?: () => void;
}

export const Countdown: React.FC<CountdownProps> = ({ onUnlock }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isBirthday, setIsBirthday] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const currentYear = now.getFullYear();
      // Target: 23rd November
      let targetDate = new Date(currentYear, 10, 23); // Month is 0-indexed (10 = Nov)

      // If passed this year, target next year
      if (now.getTime() > targetDate.getTime() && now.getDate() !== 23) {
        targetDate = new Date(currentYear + 1, 10, 23);
      }

      const difference = targetDate.getTime() - now.getTime();

      // Check if it's the birthday (23rd Nov) and time difference is small or negative (meaning today)
      if ((difference <= 0 && now.getDate() === 23 && now.getMonth() === 10) || (now.getDate() === 23 && now.getMonth() === 10)) {
         setIsBirthday(true);
         if (onUnlock) onUnlock();
         return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }
      
      setIsBirthday(false);

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    // Initial check
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [onUnlock]);

  return (
    <section className="py-16 px-4 bg-white/50 dark:bg-rose-900/30 backdrop-blur-sm rounded-3xl my-8 mx-4 md:mx-auto max-w-4xl shadow-xl border border-rose-100 dark:border-rose-800">
      <h2 className="text-3xl font-bold text-center text-rose-600 dark:text-rose-300 mb-8 font-cursive">
        Countdown to the Big Day 🎂
      </h2>

      <div className="flex flex-wrap justify-center gap-4 md:gap-8">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <motion.div 
            key={unit}
            className="flex flex-col items-center"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
          >
            <div className="w-20 h-20 md:w-24 md:h-24 bg-rose-400 rounded-2xl shadow-lg flex items-center justify-center transform rotate-3 hover:rotate-0 transition-all duration-300">
              <span className="text-3xl md:text-4xl font-bold text-white">{value}</span>
            </div>
            <span className="mt-2 text-rose-500 dark:text-rose-300 uppercase text-sm font-semibold tracking-wider">{unit}</span>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {isBirthday && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mt-10 text-center p-6 bg-rose-100 dark:bg-rose-800 rounded-xl border-2 border-rose-300"
          >
            <Gift className="w-12 h-12 mx-auto text-rose-600 mb-2 animate-bounce" />
            <h3 className="text-2xl font-bold text-rose-600 dark:text-rose-100">
              It's Jigyasa Day! 🎉💖
            </h3>
            <p className="text-rose-500 dark:text-rose-200">The page has been unlocked!</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};