import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, MapPin, MessageSquare, CircleCheck as CheckCircle, Loader, Clock, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { supabase } from '../lib/supabase';
import { COURSES } from '../lib/data';

const enquirySchema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  whatsapp: z.string().optional().or(z.literal('')),
  email: z.string().email('Enter a valid email address'),
  college: z.string().min(2, 'College name required'),
  qualification: z.string().min(2, 'Qualification required'),
  current_year: z.string().min(1, 'Select current year'),
  course_interested: z.string().min(1, 'Select a course'),
  preferred_mode: z.enum(['online', 'offline'], { errorMap: () => ({ message: 'Select preferred mode' }) }),
  preferred_batch_timing: z.string().min(1, 'Select preferred batch timing'),
  city: z.string().min(2, 'City required'),
  state: z.string().min(2, 'State required'),
  message: z.string().optional().or(z.literal('')),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

const BATCH_TIMINGS = [
  'Morning 7:00 AM - 9:00 AM',
  'Morning 9:00 AM - 11:00 AM',
  'Afternoon 2:00 PM - 4:00 PM',
  'Evening 6:00 PM - 8:00 PM',
  'Weekend 9:00 AM - 1:00 PM',
];

const QUALIFICATIONS = [
  'B.E. / B.Tech',
  'B.Sc',
  'B.Com',
  'B.A',
  'M.E. / M.Tech',
  'M.Sc',
  'MCA',
  'BCA',
  'Diploma',
  '12th / HSC',
  'Other',
];

const CURRENT_YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Final Year', 'Graduated', 'Working Professional'];

const fd = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [duplicateWarning, setDuplicateWarning] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormData>({ resolver: zodResolver(enquirySchema) });

  const onSubmit = async (data: EnquiryFormData) => {
    setLoading(true);
    setDuplicateWarning(false);
    try {
      const { data: inserted, error } = await supabase.from('enquiries').insert({
        full_name: data.full_name,
        mobile: data.mobile,
        whatsapp: data.whatsapp || data.mobile,
        email: data.email.toLowerCase(),
        college: data.college,
        qualification: data.qualification,
        current_year: data.current_year,
        course_interested: data.course_interested,
        preferred_mode: data.preferred_mode,
        preferred_batch_timing: data.preferred_batch_timing,
        city: data.city,
        state: data.state,
        message: data.message || null,
        status: 'new',
        timeline: [{ id: crypto.randomUUID(), action: 'created', description: 'Enquiry submitted via website', timestamp: new Date().toISOString() }],
      }).select('id').single();

      if (error) {
        if (error.code === '23505') {
          setDuplicateWarning(true);
          toast.error('You have already submitted an enquiry with this email and mobile number.');
        } else {
          throw error;
        }
        return;
      }

      setSubmitted(true);
      reset();
      toast.success('Enquiry submitted! We will contact you within 24 hours.');

      try {
        const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-enquiry-email`;
        await fetch(apiUrl, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ type: 'enquiry', enquiry_id: inserted?.id }),
        });
      } catch {
        // non-blocking — email is best-effort
      }
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = 'w-full px-4 py-3 rounded-xl border bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm transition-colors focus:outline-none focus:ring-2';
  const errBorder = 'border-red-400 focus:ring-red-300';
  const okBorder = 'border-gray-200 dark:border-gray-600 focus:ring-primary-300';

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div {...fd}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-blue-200 text-sm font-semibold mb-4">Get Free Consultation</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Start Your <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">Career Journey</span>
            </h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Fill out the form below and our team will reach out with personalized course guidance and batch information.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" className="w-full fill-white dark:fill-gray-950">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Contact Info */}
            <div className="space-y-5">
              <motion.div {...fd}>
                <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-2">Get in Touch</h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  We'd love to hear from you. Send us a message and we'll respond within 24 hours.
                </p>
              </motion.div>

              {[
                {
                  icon: MapPin,
                  title: 'Our Address',
                  lines: ['AuraLearns Campus', 'Tech Park, Hitech City', 'Hyderabad, Telangana 500081'],
                },
                {
                  icon: Phone,
                  title: 'Phone & WhatsApp',
                  lines: ['+91 99999 99999', '+91 88888 88888'],
                },
                {
                  icon: Mail,
                  title: 'Email',
                  lines: ['auralearns.tech@gmail.com', 'support@auralearns.com'],
                },
                {
                  icon: Clock,
                  title: 'Working Hours',
                  lines: ['Mon-Sat: 8:00 AM - 8:00 PM', 'Sunday: 9:00 AM - 5:00 PM'],
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
                    <item.icon size={18} className="text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{item.title}</p>
                    {item.lines.map(line => (
                      <p key={line} className="text-sm text-gray-600 dark:text-gray-400">{line}</p>
                    ))}
                  </div>
                </motion.div>
              ))}

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/919999999999?text=Hi%20AuraLearns!%20I'd%20like%20to%20know%20more%20about%20your%20courses."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center">
                  <MessageSquare size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-green-800 dark:text-green-300 text-sm">Chat on WhatsApp</p>
                  <p className="text-xs text-green-600 dark:text-green-400">Typically replies in minutes</p>
                </div>
              </a>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-xl p-8"
              >
                {submitted ? (
                  <div className="text-center py-10">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                      <CheckCircle className="mx-auto mb-4 text-green-500" size={64} />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Enquiry Submitted!</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      Thank you for reaching out! Our team will contact you within 24 hours.
                    </p>
                    <button onClick={() => setSubmitted(false)} className="btn-primary">Submit Another Enquiry</button>
                  </div>
                ) : duplicateWarning ? (
                  <div className="text-center py-10">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                      <AlertCircle className="mx-auto mb-4 text-amber-500" size={64} />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Already Submitted</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      We already have an enquiry from this email and mobile number. Our team will contact you soon.
                    </p>
                    <button onClick={() => setDuplicateWarning(false)} className="btn-primary">Go Back</button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-6">Get Free Consultation</h2>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name *</label>
                          <input {...register('full_name')} placeholder="Your full name" className={`${inputClass} ${errors.full_name ? errBorder : okBorder}`} />
                          {errors.full_name && <p className="text-red-500 text-xs mt-1">{errors.full_name.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address *</label>
                          <input {...register('email')} placeholder="your@email.com" type="email" className={`${inputClass} ${errors.email ? errBorder : okBorder}`} />
                          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Mobile Number *</label>
                          <input {...register('mobile')} placeholder="10-digit number (e.g. 9876543210)" maxLength={10} className={`${inputClass} ${errors.mobile ? errBorder : okBorder}`} />
                          {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">WhatsApp Number</label>
                          <input {...register('whatsapp')} placeholder="Same as mobile or different" className={`${inputClass} ${errors.whatsapp ? errBorder : okBorder}`} />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">College *</label>
                          <input {...register('college')} placeholder="Your college name" className={`${inputClass} ${errors.college ? errBorder : okBorder}`} />
                          {errors.college && <p className="text-red-500 text-xs mt-1">{errors.college.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Qualification *</label>
                          <select {...register('qualification')} className={`${inputClass} ${errors.qualification ? errBorder : okBorder}`}>
                            <option value="">Select qualification</option>
                            {QUALIFICATIONS.map(q => <option key={q} value={q}>{q}</option>)}
                          </select>
                          {errors.qualification && <p className="text-red-500 text-xs mt-1">{errors.qualification.message}</p>}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Current Year *</label>
                          <select {...register('current_year')} className={`${inputClass} ${errors.current_year ? errBorder : okBorder}`}>
                            <option value="">Select current year</option>
                            {CURRENT_YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                          </select>
                          {errors.current_year && <p className="text-red-500 text-xs mt-1">{errors.current_year.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Course Interested *</label>
                          <select {...register('course_interested')} className={`${inputClass} ${errors.course_interested ? errBorder : okBorder}`}>
                            <option value="">Select a course</option>
                            {COURSES.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
                            <option value="Other">Other</option>
                          </select>
                          {errors.course_interested && <p className="text-red-500 text-xs mt-1">{errors.course_interested.message}</p>}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Preferred Mode *</label>
                          <select {...register('preferred_mode')} className={`${inputClass} ${errors.preferred_mode ? errBorder : okBorder}`}>
                            <option value="">Select mode</option>
                            <option value="online">Online</option>
                            <option value="offline">Offline</option>
                          </select>
                          {errors.preferred_mode && <p className="text-red-500 text-xs mt-1">{errors.preferred_mode.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Preferred Batch Timing *</label>
                          <select {...register('preferred_batch_timing')} className={`${inputClass} ${errors.preferred_batch_timing ? errBorder : okBorder}`}>
                            <option value="">Select timing</option>
                            {BATCH_TIMINGS.map(t => <option key={t} value={t}>{t}</option>)}
                          </select>
                          {errors.preferred_batch_timing && <p className="text-red-500 text-xs mt-1">{errors.preferred_batch_timing.message}</p>}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">City *</label>
                          <input {...register('city')} placeholder="Your city" className={`${inputClass} ${errors.city ? errBorder : okBorder}`} />
                          {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">State *</label>
                          <input {...register('state')} placeholder="Your state" className={`${inputClass} ${errors.state ? errBorder : okBorder}`} />
                          {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state.message}</p>}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message (Optional)</label>
                        <textarea {...register('message')} rows={4} placeholder="Tell us about your goals or any specific questions..." className={`${inputClass} resize-none ${errors.message ? errBorder : okBorder}`} />
                      </div>

                      <button type="submit" disabled={loading} className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-base">
                        {loading ? <Loader size={18} className="animate-spin" /> : null}
                        {loading ? 'Submitting...' : 'Submit Enquiry'}
                      </button>
                    </form>
                  </>
                )}
              </motion.div>
            </div>
          </div>

          {/* Map placeholder */}
          <motion.div {...fd} className="mt-10 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 h-64 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={40} className="mx-auto mb-2 text-primary-500" />
              <p className="text-gray-600 dark:text-gray-400 font-medium">AuraLearns Campus</p>
              <p className="text-sm text-gray-500">Hitech City, Hyderabad, Telangana</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}