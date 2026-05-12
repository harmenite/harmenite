import { motion } from 'motion/react';
import { Monitor, Cpu, Printer, Camera, Briefcase, GraduationCap, CheckCircle2, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';

const detailedServices = [
  {
    id: 'cyber-cafe',
    title: 'Cyber Cafe Services',
    icon: Monitor,
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80',
    desc: 'Our state-of-the-art cyber cafe provides lightning-fast internet and a productive environment for all your digital needs.',
    benefits: [
      'High-speed fiber optic internet connection',
      'Secure browsing with privacy protection',
      'Professional document scanning (PDF/JPEG)',
      'Examination registrations (JAMB, WAEC, NECO)',
      'Email and cloud storage assistance',
      'Quick and clean printing services',
    ],
  },
  {
    id: 'repairs',
    title: 'Computer Repairs & Accessories',
    icon: Cpu,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
    desc: 'Expert diagnostic and repair services for laptops, desktops, and mobile devices. We also sell genuine tech accessories.',
    benefits: [
      'Motherboard repair and component replacement',
      'Software installation and OS troubleshooting',
      'Virus and malware removal',
      'Data recovery from damaged drives',
      'Genuine chargers, RAM, SSDs, and peripherals',
      'Screen and keyboard replacements',
    ],
  },
  {
    id: 'printing',
    title: 'Digital Printing & Graphic Design',
    icon: Printer,
    image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bde3?auto=format&fit=crop&w=800&q=80',
    desc: 'Premium quality printing and creative design solutions to make your brand or personal project stand out.',
    benefits: [
      'Full-color large format printing (banners, posters)',
      'Professional logo and brand identity design',
      'Business cards, flyers, and brochure printing',
      'ID card design and printing for schools/offices',
      'Custom invoice and receipt booklet production',
      'Souvenir and gift item branding',
    ],
  },
  {
    id: 'photo',
    title: 'Multimedia & Photo Services',
    icon: Camera,
    image: 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=800&q=80',
    desc: 'Breathe life into your memories with our professional photo editing, enlargement, and custom framing services.',
    benefits: [
      'Digital photo editing and retouching',
      'High-resolution photo printing/enlargement',
      'Custom wooden and synthetic framing',
      'Passport photo services (standardized)',
      'Photo restoration for old and damaged pictures',
      'Event photography and videography',
    ],
  },
  {
    id: 'consultancy',
    title: 'ICT Consultancy',
    icon: Briefcase,
    image: 'https://images.unsplash.com/photo-1454165833762-b19522f26d13?auto=format&fit=crop&w=800&q=80',
    desc: 'Strategic technology advice to help businesses optimize their infrastructure and navigate the digital landscape.',
    benefits: [
      'Network design and implementation',
      'IT infrastructure audit and optimization',
      'E-commerce setup for small businesses',
      'Digital marketing strategy and SEO',
      'Cybersecurity risk assessment',
      'Business process automation recommendations',
    ],
  },
  {
    id: 'training',
    title: 'Tech Training Programs',
    icon: GraduationCap,
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80',
    desc: 'Hands-on training sessions designed to equip you with relevant tech skills for the modern workforce.',
    benefits: [
      'Basic and Advanced Computer Appreciation',
      'Graphic Design (Photoshop, CorelDraw)',
      'Web Development (HTML, CSS, JavaScript)',
      'Data Analysis and Spreadsheet Mastery',
      'Digital Marketing training',
      'Hardware Maintenance and Networking',
    ],
  },
];

export default function Services() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-brand-blue py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-display text-white mb-6"
          >
            Professional <span className="text-brand-orange">ICT Solutions</span> for Everyone.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-brand-text-muted text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Explore our wide range of services designed to meet the demands of a digital world. High quality, efficient delivery, and affordable pricing.
          </motion.p>
        </div>
      </section>

      {/* Detailed Services Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-32">
          {detailedServices.map((service, idx) => (
            <div key={service.id} className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}>
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 1 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1 w-full"
              >
                <div className="relative group">
                  <div className="absolute -inset-4 bg-brand-orange/10 rounded-[2.5rem] -rotate-2 group-hover:rotate-0 transition-transform duration-500"></div>
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="relative z-10 w-full aspect-video lg:aspect-square object-cover rounded-[2rem] shadow-2xl"
                  />
                  <div className="absolute top-8 left-8 z-20 bg-brand-orange p-4 rounded-2xl shadow-lg">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 1 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1 space-y-8"
              >
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mb-6">{service.title}</h2>
                  <p className="text-brand-blue/70 text-lg leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.benefits.map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-3">
                      <div className="mt-1">
                        <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                      </div>
                      <span className="text-brand-blue/80 text-sm font-medium leading-normal">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <Button size="lg" onClick={() => window.location.href='/contact'}>
                    Enquire Now <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50 py-24 px-6 border-t border-brand-blue/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-brand-blue mb-8">Need a Custom Solution?</h2>
          <p className="text-brand-blue/60 text-lg mb-10 leading-relaxed">
            Every business is unique. We can create specialized tech services tailored exactly to your requirements. Let's talk about it.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" onClick={() => window.location.href='/contact'}>
              Talk to an Expert
            </Button>
            <Button size="lg" variant="outline" onClick={() => window.location.href='/apply'}>
              Join a Training Session
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
