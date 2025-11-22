import React from 'react';
import { motion } from 'framer-motion';
import { MEMORIES } from '../constants';

export const Timeline: React.FC = () => {
  return (
    <section className="py-16 px-4 max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-rose-600 dark:text-rose-300 mb-12 font-cursive">
        Our Journey Together 🚀
      </h2>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-rose-200 via-rose-400 to-rose-200 dark:from-rose-900 dark:via-rose-700 dark:to-rose-900 rounded-full"></div>

        {MEMORIES.map((mem, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`relative flex items-center justify-between mb-12 w-full ${idx % 2 === 0 ? 'flex-row-reverse' : ''}`}
          >
            {/* Spacer for the other side */}
            <div className="w-5/12" />

            {/* Dot on the line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-rose-500 rounded-full border-4 border-white dark:border-rose-950 shadow-md z-10"></div>

            {/* Content Card */}
            <div className="w-5/12 bg-white dark:bg-rose-900 p-4 rounded-xl shadow-lg border border-rose-100 dark:border-rose-800 hover:shadow-xl transition-shadow">
              <div className="aspect-video mb-3 overflow-hidden rounded-lg">
                 <img src={mem.img} alt={mem.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
              <span className="text-xs font-bold text-rose-500 uppercase tracking-wider">{mem.date}</span>
              <h3 className="text-lg font-bold text-gray-800 dark:text-rose-100">{mem.title}</h3>
              <p className="text-sm text-gray-600 dark:text-rose-300 mt-1">{mem.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};