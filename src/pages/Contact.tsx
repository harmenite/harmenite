import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, Globe } from 'lucide-react';
import Button from '../components/ui/Button';

export default function Contact() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-brand-blue py-24 px-6 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-display mb-6"
          >
            Get In <span className="text-brand-orange">Touch</span> With Us.
          </motion.h1>
          <p className="text-brand-text-muted text-lg leading-relaxed max-w-2xl mx-auto">
            Have a question? Need a quote? Or just want to say hi? We're here and ready to help you with all your tech needs.
          </p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-brand-blue mb-8">Contact Info</h2>
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 bg-brand-orange/10 rounded-2xl flex items-center justify-center text-brand-orange shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-blue/40 uppercase tracking-widest mb-1">Call Us</p>
                      <p className="text-brand-blue font-bold text-lg">+234 812 345 6789</p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="w-12 h-12 bg-brand-orange/10 rounded-2xl flex items-center justify-center text-brand-orange shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-blue/40 uppercase tracking-widest mb-1">Email Us</p>
                      <p className="text-brand-blue font-bold text-lg">info@harmenite.com.ng</p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="w-12 h-12 bg-brand-orange/10 rounded-2xl flex items-center justify-center text-brand-orange shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-blue/40 uppercase tracking-widest mb-1">Visit Us</p>
                      <p className="text-brand-blue font-bold text-lg">45 Tech Center Road, Opposite Central Park, Lagos, Nigeria</p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="w-12 h-12 bg-brand-orange/10 rounded-2xl flex items-center justify-center text-brand-orange shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-blue/40 uppercase tracking-widest mb-1">Working Hours</p>
                      <p className="text-brand-blue font-bold text-lg">Mon - Sat: 8:00 AM - 8:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-8 rounded-[2rem] border border-brand-blue/5">
                <h4 className="text-xl font-bold text-brand-blue mb-4">Chat on WhatsApp</h4>
                <p className="text-brand-blue/60 text-sm mb-6 leading-relaxed">
                  Get instant replies to your enquiries. Our team is online and ready to assist you.
                </p>
                <a 
                  href="https://wa.me/234811339932"              
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-white flex items-center justify-center gap-2 py-4 rounded-xl font-bold shadow-lg shadow-[#25D366]/20 hover:scale-[1.02] transition-transform"
                >
                  <MessageCircle size={20} />
                  Message Us on WhatsApp
                </a>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="lg:col-span-2 space-y-8">
              <div className="w-full h-[400px] bg-slate-100 rounded-[3rem] overflow-hidden shadow-inner flex items-center justify-center relative border border-brand-blue/5">
                <div className="absolute inset-0 bg-cover bg-center opacity-40 grayscale" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80')" }}></div>
                <div className="z-10 text-center">
                  <div className="w-16 h-16 bg-brand-orange text-white rounded-full flex items-center justify-center shadow-2xl mx-auto mb-4 animate-bounce">
                    <MapPin size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-blue font-display">Find Us in Lagos</h3>
                  <p className="text-brand-blue/60 font-medium">Harmenite Global Tech Hub</p>
                </div>
              </div>

              <div className="bg-white p-12 lg:p-16 rounded-[3rem] border border-brand-blue/5 shadow-xl">
                <h3 className="text-2xl font-bold text-brand-blue mb-8">Send a Quick Message</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-brand-orange/10 transition-all font-medium" placeholder="Your Name" />
                    <input className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-brand-orange/10 transition-all font-medium" placeholder="Your Email" />
                  </div>
                  <input className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-brand-orange/10 transition-all font-medium" placeholder="Subject" />
                  <textarea rows={5} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-brand-orange/10 transition-all font-medium" placeholder="How can we help you?" />
                  <Button size="lg" className="w-full py-5 md:w-fit">
                    Send Message <Send size={18} className="ml-2" />
                  </Button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
