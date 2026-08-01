import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Loader } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';
import { COURSES } from '../../lib/data';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  preselectedCourse?: string;
}

interface FormData {
  full_name: string;
  email: string;
  mobile: string;
  whatsapp: string;
  college_name: string;
  degree: string;
  passing_year: string;
  course_interested: string;
  preferred_batch: string;
  skill_level: string;
}

export default function EnrollmentModal({ isOpen, onClose, preselectedCourse }: Props) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    defaultValues: { course_interested: preselectedCourse || '' }
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const { error } = await supabase.from('contact_leads').insert({
        full_name: data.full_name,
        email: data.email,
        mobile: data.mobile,
        whatsapp: data.whatsapp || data.mobile,
        course_interested: data.course_interested,
        message: `Enrollment Request - College: ${data.college_name}, Degree: ${data.degree}, Passing Year: ${data.passing_year}, Preferred Batch: ${data.preferred_batch}, Skill Level: ${data.skill_level}`,
        status: 'new',
      });
      if (error) throw error;
      setSubmitted(true);
      toast.success('Enrollment request submitted! We will contact you soon.');
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => { setStep(1); setSubmitted(false); }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && handleClose()}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white font-display">Enroll Now</h2>
                {!submitted && <p className="text-sm text-gray-500">Step {step} of 2</p>}
              </div>
              <button onClick={handleClose} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <X size={20} />
              </button>
            </div>

            {submitted ? (
              <div className="p-10 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                  <CheckCircle className="mx-auto mb-4 text-green-500" size={64} />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Application Submitted!</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Thank you! Our team will contact you within 24 hours to discuss your enrollment details.
                </p>
                <button onClick={handleClose} className="btn-primary">
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                    <h3 className="font-semibold text-gray-700 dark:text-gray-300">Personal Details</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name *</label>
                      <input {...register('full_name', { required: true })} placeholder="Enter your full name" className="input-field" />
                      {errors.full_name && <p className="text-red-500 text-xs mt-1">Required</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address *</label>
                      <input {...register('email', { required: true, pattern: /^\S+@\S+$/i })} placeholder="your@email.com" className="input-field" type="email" />
                      {errors.email && <p className="text-red-500 text-xs mt-1">Valid email required</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Mobile Number *</label>
                      <input {...register('mobile', { required: true })} placeholder="+91 XXXXX XXXXX" className="input-field" />
                      {errors.mobile && <p className="text-red-500 text-xs mt-1">Required</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">WhatsApp Number</label>
                      <input {...register('whatsapp')} placeholder="Same as mobile or different" className="input-field" />
                    </div>
                    <button type="button" onClick={() => setStep(2)} className="btn-primary w-full">
                      Next Step
                    </button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                    <h3 className="font-semibold text-gray-700 dark:text-gray-300">Course & Education Details</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Course Interested *</label>
                      <select {...register('course_interested', { required: true })} className="input-field">
                        <option value="">Select a course</option>
                        {COURSES.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
                      </select>
                      {errors.course_interested && <p className="text-red-500 text-xs mt-1">Please select a course</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">College / University</label>
                      <input {...register('college_name')} placeholder="Your college name" className="input-field" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Degree</label>
                        <input {...register('degree')} placeholder="B.Tech / MCA / etc." className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Passing Year</label>
                        <input {...register('passing_year')} placeholder="2024" className="input-field" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Preferred Batch</label>
                      <select {...register('preferred_batch')} className="input-field">
                        <option value="">Select batch timing</option>
                        <option>Morning (7 AM - 9 AM)</option>
                        <option>Evening (6 PM - 8 PM)</option>
                        <option>Weekend (9 AM - 1 PM)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Skill Level</label>
                      <select {...register('skill_level')} className="input-field">
                        <option value="">Select your level</option>
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Advanced</option>
                      </select>
                    </div>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1">
                        Back
                      </button>
                      <button type="submit" disabled={loading} className="btn-primary flex-1 flex items-center justify-center gap-2">
                        {loading ? <Loader size={16} className="animate-spin" /> : null}
                        {loading ? 'Submitting...' : 'Submit Application'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
