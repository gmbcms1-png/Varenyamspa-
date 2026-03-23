import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Yoga Practitioner",
    text: "One of the most relaxing experiences in Rishikesh. The therapists are highly skilled and the vibe is incredibly peaceful. Perfect after a long yoga retreat.",
    rating: 5
  },
  {
    name: "Marco Rossi",
    role: "Adventure Traveler",
    text: "After river rafting, my body was exhausted. The deep tissue massage at Varenyam was exactly what I needed. Professional staff and very clean environment.",
    rating: 5
  },
  {
    name: "Ananya Sharma",
    role: "Local Resident",
    text: "The Ayurvedic treatments here are authentic and very effective. I've been coming here for months and the quality is always consistent. Highly recommended!",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-spa-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold text-xs uppercase tracking-[0.5em] mb-4 block"
          >
            Guest Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif"
          >
            What Our <span className="italic font-cursive">Guests Say</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-6 sm:p-10 rounded-3xl relative"
            >
              <Quote className="absolute top-6 right-6 text-gold/20" size={40} />
              <div className="flex text-gold mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-white/80 text-lg leading-relaxed mb-8 italic">
                "{t.text}"
              </p>
              <div>
                <h4 className="text-xl font-serif text-gold">{t.name}</h4>
                <p className="text-xs uppercase tracking-widest opacity-50">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-4 bg-white/5 px-8 py-4 rounded-full border border-white/10">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Logo.svg" 
              alt="Google" 
              className="h-5"
              referrerPolicy="no-referrer"
            />
            <span className="text-sm font-medium tracking-wide">
              4.9/5 Rating based on 645+ Google Reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
