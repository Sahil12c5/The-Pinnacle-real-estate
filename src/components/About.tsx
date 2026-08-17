"use client";

import { motion } from "framer-motion";
import { config } from "@/data/config";
import { MapPin, ShieldCheck, Leaf, Home, LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  MapPin,
  ShieldCheck,
  Leaf,
  Home,
};

export default function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-medium tracking-[0.2em] text-gold-500 uppercase mb-4">
              {config.about.title}
            </h2>
            <h3 className="text-3xl md:text-4xl font-light text-foreground mb-6 leading-tight">
              A Legacy of <span className="font-semibold text-gold-600">Excellence</span>
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              {config.about.description}
            </p>
            <p className="text-sm text-gray-500 italic border-l-2 border-gold-300 pl-4 py-1">
              {config.about.developer}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {config.about.usps.map((usp, index) => {
              const Icon = iconMap[usp.icon];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
                >
                  <div className="w-12 h-12 bg-gold-50 text-gold-600 rounded-none flex items-center justify-center mb-6 group-hover:bg-gold-600 group-hover:text-white transition-colors">
                    {Icon && <Icon size={24} strokeWidth={1.5} />}
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">{usp.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{usp.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
