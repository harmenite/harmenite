import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Monitor, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Training', path: '/training' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        scrolled ? 'bg-brand-blue/95 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-brand-orange p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
            <Monitor className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className={cn(
              "font-display font-bold text-xl leading-none",
              scrolled || isOpen ? "text-white" : "text-brand-blue"
            )}>
              HARMENITE
            </span>
            <span className={cn(
              "text-[10px] font-bold tracking-widest",
              scrolled || isOpen ? "text-brand-orange-light" : "text-brand-orange"
            )}>
              GLOBAL TECH LTD
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm font-medium tracking-wide transition-colors hover:text-brand-orange',
                location.pathname === link.path
                  ? 'text-brand-orange'
                  : scrolled ? 'text-white/80' : 'text-brand-blue/80'
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/apply"
            className="bg-brand-orange hover:bg-brand-orange-light text-white px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-brand-orange/20"
          >
            Apply Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "md:hidden p-2 rounded-lg transition-colors",
            scrolled || isOpen ? "text-white hover:bg-white/10" : "text-brand-blue hover:bg-brand-blue/5"
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-blue border-t border-white/10 shadow-2xl md:hidden overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    'flex items-center justify-between py-2 text-lg font-medium border-b border-white/5',
                    location.pathname === link.path ? 'text-brand-orange' : 'text-white/80'
                  )}
                >
                  {link.name}
                  <ChevronRight className="w-4 h-4 opacity-50" />
                </Link>
              ))}
              <Link
                to="/apply"
                className="mt-4 bg-brand-orange text-white py-4 rounded-xl text-center font-bold text-lg"
              >
                Start Training
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
