import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Award, Users, ShieldCheck } from 'lucide-react';

export default function About() {
  const highlights = [
    { icon: Award, text: '4.9★ Rated Spa in Rishikesh' },
    { icon: Users, text: 'Expert & Skilled Therapists' },
    { icon: ShieldCheck, text: 'Clean & Peaceful Environment' },
    { icon: CheckCircle2, text: 'LGBTQ+ Friendly & Inclusive' },
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop"
              alt="Spa Interior"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-gold/40 rounded-tl-3xl"></div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-gold/40 rounded-br-3xl"></div>
          
          <div className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-10 bg-gold p-6 md:p-8 rounded-2xl shadow-2xl">
            <span className="text-spa-dark text-2xl md:text-4xl font-serif block leading-none">10+</span>
            <span className="text-spa-dark text-[8px] md:text-xs uppercase tracking-widest font-bold">Years of Healing</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold text-xs uppercase tracking-[0.5em] mb-4 block">Our Story</span>
          <h2 className="text-4xl md:text-6xl font-serif mb-8">
            Affordable Luxury in the <span className="italic font-cursive">Heart of Tapovan</span>
          </h2>
          <p className="text-white/70 text-lg leading-relaxed mb-8">
            Varenyam Spa is a top-rated luxury wellness center in Rishikesh. We specialize in providing 
            premium spa treatments that are both effective and affordable. Located in the prime tourist 
            zone of Tapovan, we are the preferred choice for yoga practitioners, travelers, and locals alike.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {highlights.map((item, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="p-2 bg-gold/10 rounded-full text-gold group-hover:bg-gold group-hover:text-spa-dark transition-all duration-300">
                  <item.icon size={20} />
                </div>
                <span className="text-sm font-medium tracking-wide">{item.text}</span>
              </div>
            ))}
          </div>

          <p className="text-white/50 text-xl font-cursive border-l-2 border-gold pl-6 py-2">
            "Perfect for post-yoga relaxation, after river rafting recovery, or simply escaping the travel fatigue."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
