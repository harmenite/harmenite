import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Monitor, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-blue text-white pt-20 pb-10 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        {/* Brand Section */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-brand-orange p-1.5 rounded-lg">
              <Monitor className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col text-white">
              <span className="font-display font-bold text-xl leading-none">HARMENITE</span>
              <span className="text-[10px] font-bold tracking-widest text-brand-orange-light">GLOBAL TECH LTD</span>
            </div>
          </Link>
          <p className="text-brand-text-muted text-sm leading-relaxed max-w-xs">
            Your premier destination for high-quality ICT services, technology training, and digital solutions in Nigeria. Empowering individuals and businesses through technology.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram].map((Icon, idx) => (
              <a
                key={idx}
                href="#"
                className="w-10 h-10 rounded-full bg-brand-blue-light border border-white/10 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition-all group"
              >
                <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-bold text-lg mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-0.5 after:bg-brand-orange">Quick Links</h4>
          <ul className="space-y-4">
            {[
              { name: 'About Our Mission', path: '/about' },
              { name: 'Professional Services', path: '/services' },
              { name: 'ICT Training Programs', path: '/training' },
              { name: 'Work Gallery', path: '/gallery' },
              { name: 'Get in Touch', path: '/contact' },
              { name: 'Apply for Training', path: '/apply' },
            ].map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-brand-text-muted hover:text-brand-orange text-sm flex items-center gap-2 transition-colors">
                  <ArrowRight className="w-3 h-3 text-brand-orange" />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display font-bold text-lg mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-0.5 after:bg-brand-orange">Top Services</h4>
          <ul className="space-y-4 text-brand-text-muted text-sm capitalize">
            <li>Cyber Cafe Services</li>
            <li>Computer Repairs</li>
            <li>Digital Printing</li>
            <li>Graphic Design</li>
            <li>ICT Consultancy</li>
            <li>Digital Photo Framing</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-display font-bold text-lg mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-0.5 after:bg-brand-orange">Contact Us</h4>
          <ul className="space-y-5">
            <li className="flex items-start gap-3">
              <div className="bg-brand-blue-light p-2 rounded-lg mt-1 border border-white/5">
                <MapPin className="w-4 h-4 text-brand-orange" />
              </div>
              <span className="text-brand-text-muted text-sm leading-relaxed">
                45 Tech Center Road, Opposite Central Park, <br />Lagos, Nigeria
              </span>
            </li>
            <li className="flex items-center gap-3">
              <div className="bg-brand-blue-light p-2 rounded-lg border border-white/5">
                <Phone className="w-4 h-4 text-brand-orange" />
              </div>
              <span className="text-brand-text-muted text-sm">+234 812 345 6789</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="bg-brand-blue-light p-2 rounded-lg border border-white/5">
                <Mail className="w-4 h-4 text-brand-orange" />
              </div>
              <span className="text-brand-text-muted text-sm">info@harmenite.com.ng</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-text-muted font-medium uppercase tracking-widest">
        <p>© {currentYear} HARMENITE GLOBAL TECH LTD. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-brand-orange transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-brand-orange transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
