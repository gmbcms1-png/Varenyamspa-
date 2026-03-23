import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, Mail, MessageSquare, CheckCircle, Calendar, Sparkles, ChevronDown } from 'lucide-react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [selectedTime, setSelectedTime] = useState('09:00 AM');
  const [error, setError] = useState('');
  const [bookingDetails, setBookingDetails] = useState({
    name: '',
    service: 'Full Body Massage',
    date: '',
    time: ''
  });

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
    '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM',
    '09:00 PM', '10:00 PM'
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const formData = new FormData(e.currentTarget);
    
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const service = formData.get('service') as string;
    const date = formData.get('date') as string;
    const time = selectedTime;
    const message = formData.get('message') as string;

    const ref = 'VAR-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    setBookingRef(ref);

    setBookingDetails({
      name,
      service,
      date,
      time,
    });
    
    // Construct WhatsApp message
    const whatsappNumber = '919634579653';
    const text = `*New Booking Inquiry [Ref: ${ref}]*%0A%0A` +
      `*Name:* ${name}%0A` +
      `*Phone:* ${phone}%0A` +
      `*Service:* ${service}%0A` +
      `*Date:* ${date}%0A` +
      `*Time:* ${time}%0A` +
      `*Message:* ${message || 'N/A'}`;
    
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${text}`;
    
    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');
    
    setIsSubmitted(true);
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <section id="contact" className="section-padding bg-spa-dark">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold text-xs uppercase tracking-[0.5em] mb-4 block">Get in Touch</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8">
              Visit Our <span className="italic">Sanctuary</span>
            </h2>
            <p className="text-white/60 text-lg mb-12">
              Ready for a transformation? Visit us in the heart of Tapovan or reach out to book your session.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="p-4 bg-spa-card rounded-2xl text-gold border border-white/5 group-hover:border-gold/50 transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gold mb-1">Location</h4>
                  <p className="text-white/80 leading-relaxed">
                    Hotel Om Shivaay Inn, Badrinath Rd,<br />
                    Tapovan, Rishikesh, Uttarakhand 249192
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="p-4 bg-spa-card rounded-2xl text-gold border border-white/5 group-hover:border-gold/50 transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gold mb-1">Phone</h4>
                  <p className="text-white/80">+91 96345 79653</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="p-4 bg-spa-card rounded-2xl text-gold border border-white/5 group-hover:border-gold/50 transition-all">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gold mb-1">Timings</h4>
                  <p className="text-white/80">Open Daily: 9:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-spa-card p-6 sm:p-10 rounded-3xl border border-white/10 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-3xl font-serif mb-8">Quick Booking</h3>
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest opacity-50">Full Name</label>
                        <input 
                          name="name"
                          type="text" 
                          required
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest opacity-50">Phone Number</label>
                        <input 
                          name="phone"
                          type="tel" 
                          required
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                          placeholder="+91 00000 00000"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest opacity-50">Preferred Service</label>
                      <div className="relative">
                        <select 
                          name="service"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors appearance-none [color-scheme:dark]"
                        >
                          <option className="bg-spa-dark">Full Body Massage</option>
                          <option className="bg-spa-dark">Thai Massage</option>
                          <option className="bg-spa-dark">Deep Tissue Massage</option>
                          <option className="bg-spa-dark">Ayurvedic Treatment</option>
                          <option className="bg-spa-dark">Cupping Therapy</option>
                          <option className="bg-spa-dark">Pedicure / Foot Therapy</option>
                          <option className="bg-spa-dark">Relaxation Therapy</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gold pointer-events-none" size={16} />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest opacity-50">Desired Date</label>
                        <input 
                          name="date"
                          type="date" 
                          required
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors [color-scheme:dark]"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-widest opacity-50">Preferred Time Slot</label>
                        <div className="relative">
                          <select 
                            value={selectedTime}
                            onChange={(e) => setSelectedTime(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors appearance-none [color-scheme:dark]"
                          >
                            {timeSlots.map((slot) => (
                              <option key={slot} value={slot} className="bg-spa-dark">
                                {slot}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gold pointer-events-none" size={16} />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest opacity-50">Message (Optional)</label>
                      <textarea 
                        name="message"
                        rows={4}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                        placeholder="Tell us about your preferences..."
                      ></textarea>
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-gold text-spa-dark py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-3"
                    >
                      <MessageSquare size={18} />
                      Book Now
                    </button>
                    {error && (
                      <p className="text-red-500 text-[10px] uppercase tracking-widest text-center mt-2 font-bold animate-pulse">
                        {error}
                      </p>
                    )}
                  </form>
                  <p className="text-center text-[10px] mt-6 opacity-40 uppercase tracking-widest">
                    Or book instantly via WhatsApp for faster response
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="flex justify-center mb-6">
                    <div className="p-6 bg-gold/10 rounded-full text-gold">
                      <CheckCircle size={64} />
                    </div>
                  </div>
                  <h3 className="text-4xl font-serif mb-4 gold-gradient-text">Booking Inquiry Sent!</h3>
                  <p className="text-white/70 mb-8 max-w-sm mx-auto">
                    Thank you, <span className="text-white font-medium">{bookingDetails.name}</span>. 
                    We have received your request and will contact you shortly to confirm your sanctuary session.
                  </p>
                  
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-10 text-left space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                        <MessageSquare size={18} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest opacity-50">Reference Number</p>
                        <p className="text-sm font-mono font-bold text-gold">{bookingRef}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Sparkles className="text-gold" size={20} />
                      <div>
                        <p className="text-[10px] uppercase tracking-widest opacity-50">Service</p>
                        <p className="text-sm font-medium">{bookingDetails.service}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Calendar className="text-gold" size={20} />
                      <div>
                        <p className="text-[10px] uppercase tracking-widest opacity-50">Date & Time</p>
                        <p className="text-sm font-medium">
                          {formatDate(bookingDetails.date)} at {bookingDetails.time}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-[10px] uppercase tracking-widest opacity-40">What's Next?</p>
                    <p className="text-xs text-white/60 leading-relaxed">
                      If you haven't been redirected, you can click below to open WhatsApp and chat with our concierge directly.
                    </p>
                    <a 
                      href={`https://wa.me/919634579653?text=${encodeURIComponent(`*Booking Inquiry [Ref: ${bookingRef}]*%0A%0A*Name:* ${bookingDetails.name}%0A*Service:* ${bookingDetails.service}%0A*Date:* ${bookingDetails.date}%0A*Time:* ${bookingDetails.time}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-gold text-spa-dark px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white transition-all"
                    >
                      <Phone size={14} />
                      Chat on WhatsApp
                    </a>
                  </div>
                  
                  <div className="mt-10">
                    <button 
                      onClick={() => {
                        setIsSubmitted(false);
                        setSelectedTime('09:00 AM');
                        setError('');
                      }}
                      className="text-xs uppercase tracking-[0.3em] text-gold hover:text-white transition-colors"
                    >
                      ← Book another session
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
