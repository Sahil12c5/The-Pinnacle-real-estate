"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { config } from "@/data/config";
import { Phone, Mail, Clock } from "lucide-react";

export default function ContactForm() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");
    
    // Simulate API call or Formspree submission
    setTimeout(() => {
      setFormStatus("success");
      (e.target as HTMLFormElement).reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => setFormStatus("idle"), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-medium tracking-[0.2em] text-gold-500 uppercase mb-4">
              Get in Touch
            </h2>
            <h3 className="text-3xl md:text-5xl font-light mb-8">
              Enquire <span className="font-semibold text-gold-500">Now</span>
            </h3>
            
            <p className="text-gray-400 mb-12 max-w-md leading-relaxed">
              Register your interest today to receive the detailed brochure, floor plans, and exclusive pre-launch offers.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-center">
                <Phone className="text-gold-500 mr-4" size={20} />
                <span className="text-gray-300 tracking-wider">{config.contact.phone}</span>
              </div>
              <div className="flex items-center">
                <Mail className="text-gold-500 mr-4" size={20} />
                <span className="text-gray-300 tracking-wider">{config.contact.email}</span>
              </div>
              <div className="flex items-center">
                <Clock className="text-gold-500 mr-4" size={20} />
                <span className="text-gray-300 tracking-wider">{config.contact.officeHours}</span>
              </div>
            </div>

            <div className="flex space-x-4">
              <a href={config.contact.socials.instagram} className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 transition-colors font-medium text-xs">
                IG
              </a>
              <a href={config.contact.socials.facebook} className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 transition-colors font-medium text-xs">
                FB
              </a>
              <a href={config.contact.socials.twitter} className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 transition-colors font-medium text-xs">
                X
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/5 p-8 border border-white/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-gold-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="enquiryType" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Enquiry Type</label>
                <select
                  id="enquiryType"
                  required
                  className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-gold-500 transition-colors [&>option]:bg-foreground"
                >
                  <option value="">Select an option</option>
                  <option value="3BHK">3 BHK Premium</option>
                  <option value="4BHK">4 BHK Luxury</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="General">General Enquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-gold-500 transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={formStatus === "submitting"}
                className="w-full bg-gold-500 text-white py-4 text-sm tracking-widest uppercase hover:bg-gold-600 transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-4"
              >
                {formStatus === "submitting" ? "Sending..." : "Submit Enquiry"}
              </button>

              {formStatus === "success" && (
                <p className="text-green-400 text-sm mt-4 text-center">Thank you! Your enquiry has been received.</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
