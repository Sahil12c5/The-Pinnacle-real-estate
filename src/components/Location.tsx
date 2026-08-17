"use client";

import { motion } from "framer-motion";
import { config } from "@/data/config";
import { MapPin } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-sm font-medium tracking-[0.2em] text-gold-500 uppercase mb-2">
              Neighborhood
            </h2>
            <h3 className="text-3xl md:text-4xl font-light text-foreground">
              Prime <span className="font-semibold text-gold-600">Location</span>
            </h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 h-[400px] lg:h-[500px] w-full bg-gray-200 border border-gray-100"
          >
            <iframe
              src={config.location.mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 border border-gray-100 shadow-sm"
          >
            <div className="flex items-center mb-6 text-gold-600">
              <MapPin size={24} className="mr-3" />
              <h4 className="text-xl font-medium text-foreground">Connectivity</h4>
            </div>
            
            <p className="text-gray-600 mb-8 pb-6 border-b border-gray-100">
              {config.location.address}
            </p>

            <ul className="space-y-6">
              {config.location.landmarks.map((landmark, index) => (
                <li key={index} className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">{landmark.name}</span>
                  <span className="text-sm font-bold text-gold-600 bg-gold-50 px-3 py-1 rounded-full">
                    {landmark.distance}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
