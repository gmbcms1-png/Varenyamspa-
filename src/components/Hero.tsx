import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Phone } from 'lucide-react';
import { generateSpaHeroImage } from '../services/imageService';

export default function Hero() {
  const [heroImage, setHeroImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const img = await generateSpaHeroImage();
        setHeroImage(img);
      } catch (error) {
        console.error("Failed to generate hero image:", error);
        // Fallback to a high-quality spa image if generation fails
        setHeroImage("https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop");
      }
    };
    fetchImage();
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-spa-dark">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {heroImage && (
          <motion.img
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1.05 }}
            transition={{ duration: 1.5 }}
            src={heroImage}
            alt="Luxurious Spa Interior"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        )}
        <div className="absolute inset-0 bg-chocolate-dark/75 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-chocolate-dark/40 via-transparent to-spa-dark"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4"
        >
          <span className="font-cursive text-gold text-2xl md:text-3xl">Indulge in luxury & tranquility</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-8xl font-sans mb-8 leading-tight tracking-tight"
        >
          Relax Your Body. <br />
          <span className="gold-gradient-text font-serif italic">Rejuvenate</span> Your Soul.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl font-sans font-light tracking-wide opacity-80 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Experience premium spa therapies in the heart of Tapovan, Rishikesh. 
          Expert therapists and a serene ambiance await you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto bg-gold text-spa-dark px-10 md:px-12 py-4 md:py-5 rounded-full text-xs md:text-sm font-bold uppercase tracking-[0.2em] hover:bg-white transition-all duration-300 flex items-center justify-center gap-3 group shadow-xl shadow-gold/10"
          >
            <Phone size={18} className="group-hover:rotate-12 transition-transform" />
            Book Your Session
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto px-10 md:px-12 py-4 md:py-5 rounded-full text-xs md:text-sm font-bold uppercase tracking-[0.2em] border border-white/20 hover:bg-white/10 transition-all duration-300 flex items-center justify-center"
          >
            Explore Services
          </a>
        </motion.div>
      </div>

      {/* Floating Micro-labels */}
      <div className="absolute bottom-12 left-12 hidden lg:block">
        <div className="flex flex-col space-y-2">
          <span className="text-[10px] uppercase tracking-[0.4em] opacity-40">Location</span>
          <span className="text-xs uppercase tracking-widest font-sans">Tapovan, Rishikesh</span>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:block">
        <div className="flex flex-col space-y-2 text-right">
          <span className="text-[10px] uppercase tracking-[0.4em] opacity-40">Open Daily</span>
          <span className="text-xs uppercase tracking-widest font-sans">Until 11:00 PM</span>
        </div>
      </div>
    </section>
  );
}
