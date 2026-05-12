import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutGrid, Printer, Image, Palette, Search, ExternalLink } from 'lucide-react';

const categories = [
  { id: 'all', name: 'All Work', icon: LayoutGrid },
  { id: 'design', name: 'Graphic Design', icon: Palette },
  { id: 'printing', name: 'Digital Printing', icon: Printer },
  { id: 'photo', name: 'Photo Services', icon: Image },
];

const items = [
  {
    id: 1,
    title: 'Modern Brand Identity',
    category: 'design',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80',
    desc: 'Complete logo and branding for a local startup.',
  },
  {
    id: 2,
    title: 'Large Format Banner',
    category: 'printing',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80',
    desc: 'High-quality event banner for a city conference.',
  },
  {
    id: 3,
    title: 'Professional Photo Framing',
    category: 'photo',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
    desc: 'Elegant synthetic framing for family portraits.',
  },
  {
    id: 4,
    title: 'Corporate Stationery',
    category: 'design',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?auto=format&fit=crop&w=600&q=80',
    desc: 'Business cards and letterheads for a law firm.',
  },
  {
    id: 5,
    title: 'Product Catalog Printing',
    category: 'printing',
    image: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=600&q=80',
    desc: 'Full-color catalog for a furniture showroom.',
  },
  {
    id: 6,
    title: 'Digital Retouching',
    category: 'photo',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=600&q=80',
    desc: 'Professional restoration of a vintage 1970s photograph.',
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems = activeCategory === 'all' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-brand-orange text-sm font-bold tracking-[0.3em] uppercase mb-4 text-center">Portfolio</h2>
          <h1 className="text-4xl md:text-6xl font-bold font-display text-brand-blue mb-6">Our Work Showcase.</h1>
          <p className="text-brand-blue/60 text-lg leading-relaxed max-w-2xl mx-auto font-medium">
            A small selection of the thousands of digital projects we’ve brought to life for our clients. Quality is our baseline.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${
                activeCategory === cat.id 
                ? 'bg-brand-blue text-white shadow-xl shadow-brand-blue/20' 
                : 'bg-slate-50 text-brand-blue/60 hover:bg-slate-100 hover:text-brand-blue'
              }`}
            >
              <cat.icon size={18} />
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-[2.5rem] bg-slate-100 aspect-[4/5] shadow-sm hover:shadow-2xl transition-all"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-brand-blue via-brand-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 p-10 flex flex-col justify-end">
                  <div className="translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-brand-orange-light text-xs font-bold uppercase tracking-widest block mb-2">{item.category}</span>
                    <h4 className="text-2xl font-bold text-white mb-4">{item.title}</h4>
                    <p className="text-brand-text-muted text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                      {item.desc}
                    </p>
                    <button className="bg-white/20 backdrop-blur-md border border-white/30 text-white p-3 rounded-xl hover:bg-white hover:text-brand-blue transition-all">
                      <Search size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Client Counter */}
        <div className="mt-32 pt-20 border-t border-brand-blue/5 text-center">
          <p className="text-brand-blue/40 font-bold uppercase tracking-[0.4em] mb-12">Trusted by Local Brands</p>
          <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all">
            <div className="text-3xl font-bold font-display text-brand-blue">E-TECH</div>
            <div className="text-3xl font-bold font-display text-brand-blue">ZEN-DESIGN</div>
            <div className="text-3xl font-bold font-display text-brand-blue">PRINT-WELL</div>
            <div className="text-3xl font-bold font-display text-brand-blue">TECH-HUB</div>
          </div>
        </div>
      </div>
    </div>
  );
}
