"use client";

import { motion } from "framer-motion";
import { config } from "@/data/config";
import { 
  Car, 
  ArrowUpFromLine, 
  BatteryCharging, 
  Coffee, 
  Dumbbell, 
  Shield, 
  TreePine, 
  Waves,
  LucideIcon
} from "lucide-react";

const amenityIcons: Record<string, LucideIcon> = {
  Car, 
  ArrowUpFromLine, 
  BatteryCharging, 
  Coffee, 
  Dumbbell, 
  Shield, 
  TreePine, 
  Waves
};

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-sm font-medium tracking-[0.2em] text-gold-500 uppercase mb-2">
              World-Class Facilities
            </h2>
            <h3 className="text-3xl md:text-4xl font-light text-foreground">
              Project <span className="font-semibold text-gold-600">Amenities</span>
            </h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {config.amenities.map((amenity, index) => {
            const Icon = amenityIcons[amenity.icon];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex flex-col items-center justify-center p-8 bg-white shadow-sm hover:shadow-md transition-shadow border border-gray-100/50 group"
              >
                <div className="w-16 h-16 rounded-full bg-gold-50 text-gold-500 flex items-center justify-center mb-4 group-hover:bg-gold-500 group-hover:text-white transition-colors duration-300">
                  {Icon && <Icon size={28} strokeWidth={1.5} />}
                </div>
                <h4 className="text-sm font-medium text-gray-800 text-center uppercase tracking-wider">
                  {amenity.label}
                </h4>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
