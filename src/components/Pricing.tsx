"use client";

import { motion } from "framer-motion";
import { config } from "@/data/config";

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-sm font-medium tracking-[0.2em] text-gold-500 uppercase mb-2">
              Unit Availability
            </h2>
            <h3 className="text-3xl md:text-4xl font-light text-foreground">
              Types & <span className="font-semibold text-gold-600">Pricing</span>
            </h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {config.units.map((unit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="border border-gray-100 hover:border-gold-300 bg-white transition-colors group flex flex-col h-full"
            >
              <div className="p-8 border-b border-gray-100 flex-grow">
                <h4 className="text-2xl font-medium text-foreground mb-2 group-hover:text-gold-600 transition-colors">
                  {unit.type}
                </h4>
                <p className="text-3xl font-light text-gray-900 mb-6">
                  {unit.price}
                </p>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Carpet Area</p>
                    <p className="text-gray-700 font-medium">{unit.area}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Availability</p>
                    <p className="text-gray-700 font-medium">{unit.floors}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Specifications</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{unit.specs}</p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-gray-50/50">
                <button className="w-full py-3 bg-transparent border border-foreground text-foreground hover:bg-foreground hover:text-white transition-colors text-sm uppercase tracking-wider font-medium">
                  Request Floor Plan
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
