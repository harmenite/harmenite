import { motion } from 'motion/react';
import { Target, Eye, Users, ShieldCheck, Award, Zap } from 'lucide-react';

const values = [
  { icon: ShieldCheck, title: 'Integrity', desc: 'True to our word, reliable in our services, and honest with our clients.' },
  { icon: Zap, title: 'Innovation', desc: 'Constantly evolving with global tech trends to bring the best to Nigeria.' },
  { icon: Award, title: 'Excellence', desc: 'We don’t settle for average. Every job is a masterpiece.' },
  { icon: Users, title: 'Community', desc: 'Empowering individuals through skills and bridging the digital divide.' },
];

export default function About() {
  return (
    <div className="bg-white">
      {/* Story Section */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-brand-orange text-sm font-bold tracking-[0.3em] uppercase mb-4">Our Journey</h2>
            <h1 className="text-4xl md:text-6xl font-bold font-display text-brand-blue mb-8 leading-tight">Driving Technology Forward in Nigeria.</h1>
            <div className="space-y-6 text-brand-blue/70 text-lg leading-relaxed">
              <p>
                Founded with a vision to democratize access to high-quality technology services, HARMENITE GLOBAL TECH LTD has grown from a local cyber hub into a multi-service technology giant.
              </p>
              <p>
                Based in the heart of Nigeria, we noticed a significant gap between the need for digital services and the availability of professional, reliable providers. We set out to close that gap by building a hub that offers everything from basic browsing to complex ICT consultancy and advanced tech training.
              </p>
              <p>
                Today, we serve thousands of individuals, students, and businesses annually, providing the tools and skills necessary to thrive in an increasingly digital world.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" 
                alt="Our Team" 
                className="w-full"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-brand-orange p-10 rounded-[2rem] text-white z-20 shadow-xl hidden md:block">
              <p className="text-5xl font-bold font-display mb-2">10+</p>
              <p className="text-sm font-bold uppercase tracking-widest">Years of <br />Excellence</p>
            </div>
            <div className="absolute top-0 left-0 w-64 h-64 bg-brand-blue/5 rounded-full -ml-32 -mt-32 blur-3xl z-0"></div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-brand-blue py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-brand-blue-light p-12 rounded-[3rem] border border-white/5"
          >
            <div className="bg-brand-orange w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
              <Target size={32} className="text-white" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-6">Our Mission</h3>
            <p className="text-brand-text-muted text-lg leading-relaxed">
              To provide accessible, high-standard technology solutions and professional ICT training that empowers the Nigerian populace to achieve digital independence and business success.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-brand-blue-light p-12 rounded-[3rem] border border-white/5"
          >
            <div className="bg-brand-orange w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
              <Eye size={32} className="text-white" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-6">Our Vision</h3>
            <p className="text-brand-text-muted text-lg leading-relaxed">
              To be the leading technology hub in Nigeria, recognized for innovation, service reliability, and excellence in digital skills development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-brand-orange text-sm font-bold tracking-[0.3em] uppercase mb-4">Our Values</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-brand-blue">What Drives Us Every Day.</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {values.map((v, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="mx-auto w-16 h-16 bg-brand-blue/5 text-brand-blue rounded-full mb-6 flex items-center justify-center transition-colors hover:bg-brand-orange hover:text-white group">
                  <v.icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-brand-blue mb-4">{v.title}</h4>
                <p className="text-brand-blue/60 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Team CTA */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto rounded-[3rem] bg-linear-to-br from-brand-blue to-brand-blue-light p-12 md:p-20 text-center text-white relative overflow-hidden">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 italic serif">Join the Harmenite Family.</h2>
          <p className="text-brand-text-muted text-lg mb-10 leading-relaxed">
            Whether you are a client looking for solutions or a talent looking to grow, we are always open to new connections that drive progress.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" onClick={() => window.location.href='/contact'}>Hire Our Experts</Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brand-blue" onClick={() => window.location.href='/training'}>
              View Training Programs
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
