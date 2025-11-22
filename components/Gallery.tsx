import React from 'react';
import { motion } from 'framer-motion';

// User provided images
const photos = [
  {
    id: 1,
    url: "https://advanced-coffee-rnw909rlwt.edgeone.app/photo_6208749636303308263_y.jpg",
    caption: "My Beautiful Angel 💖"
  },
  {
    id: 2,
    url: "https://witty-aqua-fxr0vpxr9n.edgeone.app/photo_6104722251334140347_y.jpg",
    caption: "That Smile ✨"
  },
  {
    id: 3,
    url: "blob:https://imagetoourl.vercel.app/250fb6e9-1b9b-406c-b043-d394d3a16698",
    caption: "Just Perfect 🌹"
  }
];

export const Gallery: React.FC = () => {
  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold text-center text-rose-600 dark:text-rose-300 mb-12 font-cursive tracking-wider">
        MY LOVE 💖
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            className={`relative group cursor-pointer ${index === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}
          >
            <div className="aspect-[4/5] overflow-hidden rounded-2xl border-4 border-white dark:border-rose-800 shadow-xl bg-rose-100">
              <img 
                src={photo.url} 
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-bold text-xl drop-shadow-md font-cursive">{photo.caption}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};