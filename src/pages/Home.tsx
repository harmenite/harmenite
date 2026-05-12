import { motion } from 'motion/react';
import { ArrowRight, Monitor, Cpu, Printer, Camera, Briefcase, GraduationCap, Users, ShieldCheck, Zap, Globe, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const services = [
  {
    title: 'Cyber Cafe Services',
    desc: 'High-speed internet browsing, scanning, and high-quality digital printing.',
    icon: Globe,
    color: 'bg-blue-500',
  },
  {
    title: 'Computer Repairs',
    desc: 'Expert hardware fixing, peripheral sales, and system optimization.',
    icon: Cpu,
    color: 'bg-orange-500',
  },
  {
    title: 'Graphic Design',
    desc: 'Professional branding, logo design, and digital art creation for businesses.',
    icon: Monitor,
    color: 'bg-purple-500',
  },
  {
    title: 'ICT Training',
    desc: 'Comprehensive tech skills training for individuals and corporate teams.',
    icon: GraduationCap,
    color: 'bg-green-500',
  },
  {
    title: 'Digital Printing',
    desc: 'Large format printing, custom banners, and high-volume corporate docs.',
    icon: Printer,
    color: 'bg-red-500',
  },
  {
    title: 'Multimedia Services',
    desc: 'Photo editing, enlargement, and custom framing for your memories.',
    icon: Camera,
    color: 'bg-pink-500',
  },
];

const stats = [
  { label: 'Happy Clients', value: '2,500+' },
  { label: 'Projects Completed', value: '4,800+' },
  { label: 'Students Trained', value: '1,200+' },
  { label: 'Years Experience', value: '10+' },
];

const testimonials = [
  {
    name: 'Chidi Okafor',
    role: 'Small Business Owner',
    text: 'Harmenite transformed my business branding. Their graphic design team is top-notch and very professional.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
  },
  {
    name: 'Sarah Ibrahim',
    role: 'ICT Student',
    text: 'The computer training program was practical and easy to follow. I now work as a freelance developer thanks to them!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
  },
  {
    name: 'Emeka Nwosu',
    role: 'Corporate Manager',
    text: 'Their cyber cafe and printing services are the most reliable in the city. Fast, efficient, and great quality.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80',
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-10">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1920&q=80" 
            alt="Technology background" 
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-linear-to-b from-white via-white/80 to-white"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-orange/10 rounded-full text-brand-orange text-xs font-bold tracking-widest uppercase mb-6">
              <Zap className="w-4 h-4" />
              Empowering Nigeria through Tech
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-display text-brand-blue leading-[1.1] mb-6">
              Your Complete <span className="text-brand-orange">Technology</span> Hub and <span className="text-brand-orange">ICT</span> Partner.
            </h1>
            <p className="text-lg text-brand-blue/70 mb-10 leading-relaxed max-w-xl">
              From expert computer repairs and high-speed cyber services to professional graphic design and industry-standard ICT training. We bring global tech standards to your doorstep.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="group" onClick={() => window.location.href='/services'}>
                Our Services <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => window.location.href='/contact'}>
                Consultation
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-4 py-4 px-6 bg-brand-blue/5 rounded-2xl w-fit border border-brand-blue/5">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <span className="font-bold text-brand-blue">2.5k+</span> <span className="text-brand-blue/60">Trusted Clients in Nigeria</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80" 
                alt="Tech Services" 
                className="w-full aspect-square md:aspect-video object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-brand-blue/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <div className="glass-card p-4 rounded-xl text-white">
                  <p className="text-brand-orange font-bold text-sm mb-1 uppercase tracking-wider">Latest Innovation</p>
                  <p className="font-display font-medium text-lg leading-tight">Advanced ICT Solutions for Nigerian Businesses</p>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-orange/10 rounded-full blur-3xl z-0"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-brand-blue/10 rounded-full blur-3xl z-0"></div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-brand-blue py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-brand-orange mb-2">{stat.value}</div>
                <div className="text-brand-text-muted text-sm uppercase tracking-widest font-semibold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text- brand-orange text-sm font-bold tracking-[0.3em] uppercase mb-4">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-brand-blue mb-6">Comprehensive Tech Services Under One Roof.</h3>
            <p className="text-brand-blue/60 leading-relaxed text-lg italic serif">
              We provide tailored ICT solutions that bridge the gap between complex technology and everyday business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl border border-brand-blue/5 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-7 h-7" />
                </div>
                <h4 className="text-2xl font-bold text-brand-blue mb-4">{service.title}</h4>
                <p className="text-brand-blue/60 mb-8 leading-relaxed">
                  {service.desc}
                </p>
                <Link to="/services" className="inline-flex items-center text-brand-blue font-bold group-hover:text-brand-orange transition-colors">
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
              {[
                { title: 'Reliability', desc: 'Consistent 99% uptime for cyber cafe and digital jobs.', icon: ShieldCheck },
                { title: 'Speed', desc: 'Fast processing for repairs and digital printing.', icon: Zap },
                { title: 'Expertise', icon: Briefcase, desc: 'Certified tech professionals with years of experience.' },
                { title: 'Client-Centric', icon: Users, desc: 'We listen and adapt to your specific tech needs.' },
              ].map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-4 -top-4 w-12 h-12 bg-brand-orange/5 rounded-full z-0"></div>
                  <div className="relative z-10">
                    <item.icon className="w-10 h-10 text-brand-orange mb-4" />
                    <h5 className="text-xl font-bold text-brand-blue mb-2">{item.title}</h5>
                    <p className="text-brand-blue/60 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-brand-orange text-sm font-bold tracking-[0.3em] uppercase mb-4">Why Harmenite?</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-brand-blue mb-8 leading-tight">We Build Trust Through Exceptional Service.</h3>
            <p className="text-brand-blue/70 text-lg leading-relaxed mb-8">
              At Harmenite Global Tech Ltd, we don’t just offer services; we build relationships. Our commitment to excellence has made us a household name in tech services across the region.
            </p>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
              alt="Team Meeting" 
              className="rounded-3xl shadow-xl w-full"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 bg-brand-blue">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-brand-orange text-sm font-bold tracking-[0.3em] uppercase mb-4">Testimonials</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">What Our Clients Say.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-brand-blue-light p-10 rounded-3xl border border-white/5 relative"
              >
                <div className="absolute top-10 right-10 text-brand-orange/20">
                  <MessageSquare size={48} />
                </div>
                <div className="flex items-center gap-4 mb-8">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full border-2 border-brand-orange" />
                  <div>
                    <h5 className="font-bold text-white">{t.name}</h5>
                    <p className="text-xs text-brand-orange-light font-medium">{t.role}</p>
                  </div>
                </div>
                <p className="text-brand-text-muted italic leading-relaxed">"{t.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto bg-linear-to-r from-brand-orange to-brand-orange-light rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-brand-orange/20">
          <div className="relative z-10 text-white">
            <h2 className="text-4xl md:text-6xl font-bold font-display mb-8">Ready to Elevate Your Technology Experience?</h2>
            <p className="text-xl opacity-90 mb-12 max-w-2xl mx-auto">
              Join thousands of satisfied customers. Visit our hub today or contact us for a professional consultation.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Button size="lg" className="bg-white text-brand-orange hover:bg-slate-100" onClick={() => window.location.href='/contact'}>
                Contact Us Now
              </Button>
              <Button size="lg" variant="secondary" onClick={() => window.location.href='/services'}>
                Explore Services
              </Button>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
        </div>
      </section>
    </div>
  );
}
