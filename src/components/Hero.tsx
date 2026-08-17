"use client";

import { motion } from "framer-motion";
import { config } from "@/data/config";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden" id="home">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img
          src={config.hero.image}
          alt={config.hero.projectName}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto flex flex-col items-center justify-center h-full pt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gold-400 text-sm md:text-base font-medium tracking-[0.2em] uppercase mb-4"
        >
          {config.hero.tagline}
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-wider mb-8"
        >
          {config.hero.projectName}
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <a
            href="#contact"
            className="inline-block bg-gold-500 text-white px-8 py-4 text-sm tracking-widest uppercase hover:bg-gold-600 transition-colors"
          >
            {config.hero.ctaText}
          </a>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-0 left-0 w-full z-20 bg-black/60 backdrop-blur-sm border-t border-white/10 hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-4 gap-4 divide-x divide-white/20">
            {config.hero.highlights.map((highlight, index) => (
              <div key={index} className="px-6 text-center">
                <p className="text-white/60 text-xs uppercase tracking-wider mb-1">{highlight.label}</p>
                <p className="text-white text-lg font-medium">{highlight.value}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/50 hover:text-white transition-colors md:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <ArrowDown className="animate-bounce" size={24} />
      </motion.a>
    </section>
  );
}
