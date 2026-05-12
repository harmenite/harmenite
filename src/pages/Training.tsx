import { motion } from 'motion/react';
import { BookOpen, Clock, Award, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const courses = [
  {
    title: 'Basic Computer Appreciation',
    duration: '1 Month',
    level: 'Beginner',
    desc: 'Perfect for those new to technology. Master Windows, file management, and core internet safety.',
    includes: ['Windows Fundamentals', 'Typing Skills', 'Email Etiquette', 'Google Suite Basics'],
    featured: false,
  },
  {
    title: 'Professional Desktop Publishing',
    duration: '3 Months',
    level: 'Intermediate',
    desc: 'Learn high-end document design and prepress skills using industry-standard software.',
    includes: ['Microsoft Word Mastery', 'Excel for Business', 'Publisher & PowerPoint', 'Digital Printing Prep'],
    featured: true,
  },
  {
    title: 'Graphic Design Mastery',
    duration: '4 Months',
    level: 'Advanced',
    desc: 'Unleash your creativity with professional graphic design software and branding strategies.',
    includes: ['Adobe Photoshop', 'CorelDraw Graphics', 'Adobe Illustrator', 'Portfolio Development'],
    featured: false,
  },
  {
    title: 'Web Design & Development',
    duration: '6 Months',
    level: 'Advanced',
    desc: 'Learn to build modern, responsive websites and understand how the internet works.',
    includes: ['HTML5 & CSS3', 'JavaScript Basics', 'React.js Overview', 'Hosting & Domain Setup'],
    featured: false,
  },
  {
    title: 'Digital Marketing & SEO',
    duration: '2 Months',
    level: 'Intermediate',
    desc: 'Grow any business online with proven digital marketing tactics and search optimization.',
    includes: ['Social Media Marketing', 'Content Strategy', 'Google Ads/SEO', 'Analytics & Reports'],
    featured: false,
  },
];

export default function Training() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-brand-blue-light py-24 px-6 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-bold font-display mb-6"
          >
            Launch Your <span className="text-brand-orange">Tech Career</span>.
          </motion.h1>
          <p className="text-brand-text-muted text-lg leading-relaxed max-w-2xl mx-auto">
            Practical, hands-on training programs in Nigeria’s most in-demand tech skills. Learn from experts, build a portfolio, and get certified.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 bg-slate-50 border-b border-brand-blue/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: BookOpen, title: 'Practical Learning', desc: 'No boring theory. We focus 100% on hands-on practical sessions with real-world projects.' },
            { icon: Clock, title: 'Flexible Schedules', desc: 'Morning and evening sessions available to fit your busy schedule or work commitments.' },
            { icon: Award, title: 'Professional Certs', desc: 'Receive a recognized certificate from Harmenite Global Tech upon successful completion.' },
          ].map((benefit, idx) => (
            <div key={idx} className="flex gap-6">
              <div className="bg-brand-orange/10 p-4 rounded-2xl h-fit">
                <benefit.icon className="w-8 h-8 text-brand-orange" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-brand-blue mb-2">{benefit.title}</h4>
                <p className="text-brand-blue/60 text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Courses List */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-brand-blue mb-6">Available Programs.</h2>
            <p className="text-brand-blue/60 max-w-2xl mx-auto text-lg leading-relaxed">
              Find the right program to match your career goals. From absolute beginners to advanced tech enthusiasts.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {courses.map((course, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`p-8 rounded-[2.5rem] border ${course.featured ? 'bg-brand-blue border-brand-blue shadow-2xl' : 'bg-white border-brand-blue/5 shadow-sm hover:shadow-xl'} transition-all flex flex-col md:flex-row gap-8`}
              >
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${course.featured ? 'bg-brand-orange text-white' : 'bg-brand-blue/5 text-brand-blue'}`}>
                      {course.level}
                    </span>
                    <span className={`text-xs font-semibold ${course.featured ? 'text-brand-orange-light' : 'text-brand-orange'}`}>
                      {course.duration}
                    </span>
                  </div>
                  <h4 className={`text-2xl font-bold mb-4 ${course.featured ? 'text-white' : 'text-brand-blue'}`}>
                    {course.title}
                  </h4>
                  <p className={`text-sm mb-8 leading-relaxed ${course.featured ? 'text-brand-text-muted' : 'text-brand-blue/60'}`}>
                    {course.desc}
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    {course.includes.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle className={`w-4 h-4 ${course.featured ? 'text-brand-orange-light' : 'text-brand-orange'}`} />
                        <span className={`text-sm font-medium ${course.featured ? 'text-brand-text-muted' : 'text-brand-blue/70'}`}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:w-48 flex flex-col justify-end">
                  <Link to="/apply">
                    <Button 
                      variant={course.featured ? 'primary' : 'outline'} 
                      fullWidth 
                      className="whitespace-nowrap"
                    >
                      Enroll Now
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section className="bg-slate-50 py-24 px-6">
        <div className="max-w-4xl mx-auto rounded-[3rem] bg-white p-12 shadow-sm border border-brand-blue/5">
          <h3 className="text-3xl font-bold text-brand-blue mb-10 text-center">Frequently Asked Questions</h3>
          <div className="space-y-8">
            {[
              { q: 'Will I get a certificate?', a: 'Yes, every student who successfully passes the final assessment receives a professional certificate.' },
              { q: 'Can I pay in installments?', a: 'We have flexible payment plans for our longer duration courses (3-6 months), allowing you to pay in monthly chunks.' },
              { q: 'What tools do I need?', a: 'We provide computers in our training hub, but we highly recommend students to have their own laptops for practice at home.' },
            ].map((item, i) => (
              <div key={i} className="border-b border-brand-blue/5 pb-8 last:border-0 last:pb-0">
                <h5 className="text-lg font-bold text-brand-blue mb-3">{item.q}</h5>
                <p className="text-brand-blue/60 leading-relaxed text-sm">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
