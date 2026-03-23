import React from 'react';
import { Instagram, Facebook, Twitter, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-spa-dark border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex flex-col mb-6">
              <span className="text-3xl font-serif tracking-widest text-gold uppercase">Varenyam</span>
              <span className="text-[10px] tracking-[0.3em] uppercase opacity-60 -mt-1">Luxury Spa Rishikesh</span>
            </div>
            <p className="text-white/50 max-w-md leading-relaxed mb-8">
              Experience the perfect blend of traditional healing and modern relaxation. 
              Our mission is to provide world-class wellness therapies that rejuvenate 
              your body and soul in the spiritual heart of India.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-gold hover:border-gold transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-gold text-sm uppercase tracking-widest font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="#" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#testimonials" className="hover:text-gold transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold text-sm uppercase tracking-widest font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="#services" className="hover:text-gold transition-colors">Thai Massage</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Deep Tissue</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Ayurvedic Healing</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Cupping Therapy</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Foot Therapy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
            © 2026 Varenyam Spa Rishikesh. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/30">
            Made with <Heart size={10} className="text-red-500 fill-red-500" /> for Wellness
          </div>
        </div>
      </div>
    </footer>
  );
}
