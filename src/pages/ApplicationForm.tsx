import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, Send, Loader2, AlertCircle } from 'lucide-react';
import Button from '../components/ui/Button';

const formSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Invalid phone number'),
  program: z.string().min(1, 'Please select a program'),
  info: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function ApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    console.log('Form data:', data);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
  };

  return (
    <div className="min-h-screen bg-slate-50 py-24 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-brand-blue/5">
        
        {/* Left Side: Info */}
        <div className="bg-brand-blue p-12 lg:p-16 text-white flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold font-display mb-6">Start Your <span className="text-brand-orange">Journey</span>.</h1>
            <p className="text-brand-text-muted text-lg leading-relaxed mb-10">
              Complete the form to apply for any of our training programs or request detailed ICT consultancy services. Our team will contact you within 24 hours.
            </p>
            
            <ul className="space-y-6">
              {[
                'Practical hands-on training',
                'Expert mentorship',
                'Professional certification',
                'Job placement assistance',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div className="bg-white/10 p-1.5 rounded-full">
                    <CheckCircle className="w-5 h-5 text-brand-orange" />
                  </div>
                  <span className="text-brand-text-muted font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="mt-12 pt-12 border-t border-white/5">
            <p className="text-sm font-bold text-brand-orange uppercase tracking-widest mb-2">Need help?</p>
            <p className="text-white font-medium text-lg">+234 812 345 6789</p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-12 lg:p-16 relative">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-bold text-brand-blue mb-8">Application Form</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-brand-blue mb-2 uppercase tracking-wide">Full Name</label>
                    <input
                      {...register('fullName')}
                      className={`w-full bg-slate-50 border ${errors.fullName ? 'border-red-500 bg-red-50' : 'border-slate-200'} rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-brand-orange/10 transition-all font-medium`}
                      placeholder="Enter your full name"
                    />
                    {errors.fullName && (
                      <p className="text-red-500 text-xs mt-2 flex items-center gap-1 font-bold">
                        <AlertCircle className="w-3 h-3" /> {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-brand-blue mb-2 uppercase tracking-wide">Email Address</label>
                      <input
                        {...register('email')}
                        className={`w-full bg-slate-50 border ${errors.email ? 'border-red-500 bg-red-50' : 'border-slate-200'} rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-brand-orange/10 transition-all font-medium`}
                        placeholder="example@gmail.com"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs mt-2 flex items-center gap-1 font-bold">
                          <AlertCircle className="w-3 h-3" /> {errors.email.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-brand-blue mb-2 uppercase tracking-wide">Phone Number</label>
                      <input
                        {...register('phone')}
                        className={`w-full bg-slate-50 border ${errors.phone ? 'border-red-500 bg-red-50' : 'border-slate-200'} rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-brand-orange/10 transition-all font-medium`}
                        placeholder="08012345678"
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-xs mt-2 flex items-center gap-1 font-bold">
                          <AlertCircle className="w-3 h-3" /> {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-brand-blue mb-2 uppercase tracking-wide">Select Program</label>
                    <select
                      {...register('program')}
                      className={`w-full bg-slate-50 border ${errors.program ? 'border-red-500 bg-red-50' : 'border-slate-200'} rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-brand-orange/10 transition-all font-medium appearance-none`}
                    >
                      <option value="">Select a course or service</option>
                      <option value="basic-comp">Basic Computer Appreciation</option>
                      <option value="graphic-design">Graphic Design Mastery</option>
                      <option value="web-dev">Web Design & Development</option>
                      <option value="consultancy">ICT Consultancy</option>
                      <option value="repairs">Computer Repair Service</option>
                    </select>
                    {errors.program && (
                      <p className="text-red-500 text-xs mt-2 flex items-center gap-1 font-bold">
                        <AlertCircle className="w-3 h-3" /> {errors.program.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-brand-blue mb-2 uppercase tracking-wide">Message (Optional)</label>
                    <textarea
                      {...register('info')}
                      rows={4}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-brand-orange/10 transition-all font-medium resize-none"
                      placeholder="Any additional information or questions?"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-5 text-lg font-bold flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <>
                        Submit Application <Send className="ml-2 w-5 h-5" />
                      </>
                    )}
                  </Button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl shadow-green-500/20 mb-4">
                  <CheckCircle size={48} />
                </div>
                <h2 className="text-3xl font-bold text-brand-blue font-display">Application Received!</h2>
                <p className="text-brand-blue/60 max-w-sm mb-10 leading-relaxed font-medium">
                  Thank you for applying. One of our tech consultants will review your information and get back to you shortly.
                </p>
                <Button variant="outline" size="lg" onClick={() => setIsSuccess(false)}>
                  Back to Form
                </Button>
                <Button variant="ghost" onClick={() => window.location.href='/'}>
                  Go to Homepage
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
