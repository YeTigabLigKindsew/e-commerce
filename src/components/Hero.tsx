import React from 'react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden flex items-end p-6 sm:p-10 border-b border-border-main">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/ethiopian_traditional_luxury_hero_1778310681009.png"
          alt="Luxury Traditional Fashion"
          className="w-full h-full object-cover grayscale opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-page-bg/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 sm:space-y-10"
        >
          <div className="space-y-4">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.4em] text-brand block">
              // DROP_AUTUMN_2026
            </span>
            <h1 className="text-6xl sm:text-8xl md:text-[10rem] font-black uppercase leading-[0.8] tracking-tighter text-text-main">
              Kindsew<br />
              <span className="italic text-brand">Market.</span>
            </h1>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8 sm:gap-10 md:items-end justify-between">
            <p className="text-lg sm:text-xl text-text-main font-bold max-w-md uppercase tracking-tight leading-tight">
              Honoring the hands that weave. High-end Ethiopian craftsmanship for the modern global connoisseur.
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <button className="flex-1 sm:flex-none bg-brand text-white px-8 sm:px-10 py-4 sm:py-5 text-xs sm:text-sm font-black uppercase tracking-widest shadow-neo rounded-full hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                Shop Collection
              </button>
              <button className="flex-1 sm:flex-none bg-text-main text-page-bg dark:border-2 dark:border-brand dark:text-brand px-8 sm:px-10 py-4 sm:py-5 text-xs sm:text-sm font-black uppercase tracking-widest shadow-neo rounded-full hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                The Archive
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Index */}
      <div className="absolute top-6 right-6 sm:top-10 sm:right-10 flex flex-col items-end opacity-20 font-mono text-[8px] sm:text-[10px] font-bold uppercase">
        <span>Lng // 38.7578</span>
        <span>Lat // 9.0227</span>
        <span>UTC // 2026-05-09</span>
      </div>
    </section>
  );
}
