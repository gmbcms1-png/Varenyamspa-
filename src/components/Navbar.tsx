import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, ChevronUp } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-spa-dark/80 backdrop-blur-lg py-4 shadow-2xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <span className="text-2xl md:text-3xl font-serif tracking-widest text-gold uppercase">Varenyam</span>
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-60 -mt-1">Luxury Spa Rishikesh</span>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm uppercase tracking-widest hover:text-gold transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-gold text-spa-dark px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 flex items-center gap-2"
          >
            <Phone size={14} />
            Book Now
          </a>
        </div>

        {/* Mobile Toggle & Call */}
        <div className="flex items-center gap-4 md:hidden">
          <a
            href="tel:+919634579653"
            className="text-gold p-2 border border-gold/20 rounded-full"
            aria-label="Call Us"
          >
            <Phone size={20} />
          </a>
          <button
            className="text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] md:hidden bg-spa-dark/95 backdrop-blur-2xl flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-6 right-6 text-white p-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>

            <div className="flex flex-col items-center space-y-8 w-full px-12">
              <div className="flex flex-col items-center mb-8">
                <span className="text-3xl font-serif tracking-widest text-gold uppercase">Varenyam</span>
                <span className="text-[10px] tracking-[0.3em] uppercase opacity-60">Luxury Spa Rishikesh</span>
              </div>

              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-serif tracking-widest hover:text-gold transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full bg-gold text-spa-dark py-4 rounded-full text-center font-bold uppercase tracking-widest text-sm mt-4"
              >
                Book Now
              </motion.a>

              <div className="pt-12 flex flex-col items-center space-y-4 opacity-60">
                <p className="text-[10px] uppercase tracking-[0.3em]">Tapovan, Rishikesh</p>
                <p className="text-[10px] uppercase tracking-[0.3em]">+91 96345 79653</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Back to Top Button */}
      <AnimatePresence>
        {isScrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 left-8 z-40 p-4 bg-gold text-spa-dark rounded-full shadow-2xl hover:bg-white transition-all duration-300 group"
            aria-label="Back to top"
          >
            <ChevronUp size={24} className="group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </nav>
  );
}
