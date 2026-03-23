import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Wind, Droplets, Leaf, Fingerprint, Footprints, X, CheckCircle2, User } from 'lucide-react';

const services = [
  {
    title: 'Full Body Massage',
    description: 'A comprehensive therapy to release tension and improve circulation across your entire body.',
    longDescription: 'Our signature Full Body Massage is designed to provide complete physical and mental relaxation. Using a blend of premium essential oils and rhythmic strokes, our therapists target major muscle groups to dissolve stress and promote a deep sense of well-being.',
    benefits: ['Reduces cortisol levels & stress', 'Improves blood and lymph circulation', 'Relieves muscle stiffness and aches', 'Enhances sleep quality'],
    therapist: { name: 'Rajesh Kumar', role: 'Senior Wellness Expert', experience: '8+ Years' },
    icon: Sparkles,
    price: 'Starting at ₹1500',
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Thai Massage',
    description: 'Traditional Thai stretching and pressure point therapy for flexibility and energy flow.',
    longDescription: 'Experience the "lazy man\'s yoga." Traditional Thai Massage combines assisted stretching, acupressure, and energy work. Performed on a floor mat, this therapy helps unblock energy channels and significantly improves range of motion.',
    benefits: ['Increases body flexibility', 'Relieves tension headaches', 'Boosts energy levels', 'Improves posture and alignment'],
    therapist: { name: 'Sita Thapa', role: 'Traditional Thai Specialist', experience: '6+ Years' },
    icon: Wind,
    price: 'Starting at ₹1800',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=1974&auto=format&fit=crop'
  },
  {
    title: 'Deep Tissue Massage',
    description: 'Intense pressure targeting deep muscle layers, perfect for post-yoga or rafting recovery.',
    longDescription: 'Ideal for athletes or those with chronic muscle tension. This therapy uses slow, deliberate strokes and deep finger pressure to reach the inner layers of your muscles and connective tissues, breaking up scar tissue and "knots."',
    benefits: ['Treats chronic muscle pain', 'Speeds up injury recovery', 'Reduces inflammation', 'Lowers high blood pressure'],
    therapist: { name: 'Amit Negi', role: 'Sports Recovery Expert', experience: '10+ Years' },
    icon: Fingerprint,
    price: 'Starting at ₹2000',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Ayurvedic Treatments',
    description: 'Ancient Indian healing techniques using herbal oils to balance your mind, body, and spirit.',
    longDescription: 'Rooted in ancient Vedic wisdom, our Ayurvedic treatments (like Abhyanga) use warm, herb-infused oils tailored to your dosha. This holistic approach detoxifies the body while calming the nervous system.',
    benefits: ['Eliminates toxins (Ama)', 'Balances the three Doshas', 'Nourishes the skin and tissues', 'Calms the mind and reduces anxiety'],
    therapist: { name: 'Priya Sharma', role: 'Ayurvedic Practitioner', experience: '7+ Years' },
    icon: Leaf,
    price: 'Starting at ₹2200',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Cupping Therapy',
    description: 'Suction-based therapy to increase blood flow, reduce inflammation, and promote healing.',
    longDescription: 'A specialized therapy where silicone or glass cups are placed on the skin to create suction. This "reverse massage" pulls blood to the surface, promoting cellular repair and releasing deep-seated muscle tension.',
    benefits: ['Promotes rapid blood flow', 'Triggers immune system response', 'Releases myofascial tension', 'Detoxifies skin and muscles'],
    therapist: { name: 'Vikram Singh', role: 'Therapeutic Specialist', experience: '5+ Years' },
    icon: Droplets,
    price: 'Starting at ₹1200',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Pedicure & Foot Therapy',
    description: 'Relaxing foot soak and massage to soothe tired feet after long travels or trekking.',
    longDescription: 'Your feet carry you through your journey; give them the care they deserve. Our foot therapy includes a warm herbal soak, exfoliation, and a targeted reflexology massage to relieve fatigue and improve overall health.',
    benefits: ['Relieves foot and leg fatigue', 'Stimulates reflex points', 'Prevents fungal infections', 'Promotes full-body relaxation'],
    therapist: { name: 'Maya Bisht', role: 'Reflexology Expert', experience: '4+ Years' },
    icon: Footprints,
    price: 'Starting at ₹800',
    image: 'https://images.unsplash.com/photo-1610991148731-30716af1b399?q=80&w=2070&auto=format&fit=crop'
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <section id="services" className="section-padding bg-spa-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold text-xs uppercase tracking-[0.5em] mb-4 block"
          >
            Our Offerings
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif"
          >
            Wellness <span className="italic font-cursive">Experiences</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover="hover"
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl bg-spa-card border border-white/5 hover:border-gold/30 transition-all duration-500 cursor-pointer"
              onClick={() => setSelectedService(service)}
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex justify-between items-start mb-4">
                  <motion.div 
                    variants={{
                      hover: { rotate: 12, scale: 1.1 }
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                    className="p-3 bg-gold/10 rounded-lg text-gold group-hover:bg-gold group-hover:text-spa-dark transition-colors duration-300"
                  >
                    <service.icon size={24} />
                  </motion.div>
                  <span className="text-xs font-mono text-gold/60">{service.price}</span>
                </div>
                <h3 className="text-2xl font-serif mb-3 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="flex justify-between items-center">
                  <button
                    className="text-xs uppercase tracking-widest font-bold text-gold flex items-center gap-2 group/link"
                  >
                    View Details
                    <span className="w-0 group-hover/link:w-8 h-[1px] bg-gold transition-all duration-300"></span>
                  </button>
                  <a
                    href="#contact"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-full border border-white/10 hover:bg-gold hover:text-spa-dark transition-all"
                  >
                    <Sparkles size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-spa-dark/95 backdrop-blur-xl"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full h-full sm:h-auto sm:max-w-5xl bg-spa-card sm:rounded-3xl border-0 sm:border border-white/10 overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-screen sm:max-h-[90vh]"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-3 bg-spa-dark/50 backdrop-blur-md rounded-full text-white hover:bg-gold hover:text-spa-dark transition-all"
              >
                <X size={24} />
              </button>

              {/* Image Section */}
              <div className="w-full md:w-1/2 h-64 sm:h-80 md:h-auto relative flex-shrink-0">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-spa-card via-transparent to-transparent md:bg-gradient-to-r" />
              </div>

              {/* Content Section */}
              <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-12 overflow-y-auto">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gold/10 rounded-lg text-gold">
                    <selectedService.icon size={20} />
                  </div>
                  <span className="text-xs uppercase tracking-[0.3em] text-gold">{selectedService.price}</span>
                </div>

                <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-6">{selectedService.title}</h3>
                
                <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-8">
                  {selectedService.longDescription}
                </p>

                <div className="mb-10">
                  <h4 className="text-sm uppercase tracking-widest font-bold text-gold mb-4">Key Benefits</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {selectedService.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm text-white/80">
                        <CheckCircle2 size={16} className="text-gold flex-shrink-0" />
                        {benefit}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6 pt-8 border-t border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gold border border-white/10">
                      <User size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest opacity-50">Expert Therapist</p>
                      <p className="text-sm font-medium">{selectedService.therapist.name}</p>
                      <p className="text-[10px] text-gold/60">{selectedService.therapist.experience} Experience</p>
                    </div>
                  </div>

                  <a
                    href="#contact"
                    onClick={() => setSelectedService(null)}
                    className="bg-gold text-spa-dark px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white transition-all text-center"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
