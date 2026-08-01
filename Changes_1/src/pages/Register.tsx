import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Loader, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';

interface FormData {
  full_name: string;
  email: string;
  password: string;
  confirm_password: string;
}

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>();
  const password = watch('password');

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    const { error } = await signUp(data.email, data.password, data.full_name);
    setLoading(false);
    if (error) {
      toast.error(error.message || 'Registration failed. Please try again.');
    } else {
      toast.success('Account created successfully! Welcome to AuraLearns!');
      navigate('/student/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-1 hero-gradient items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="relative z-10 text-center text-white max-w-md">
          <img src="/logo.png" alt="AuraLearns" className="w-20 h-20 mx-auto mb-6 object-contain" />
          <h2 className="text-3xl font-display font-bold mb-3">Start Your Journey!</h2>
          <p className="text-blue-200 mb-8">Join 5000+ students who've transformed their careers with AuraLearns.</p>
          <div className="bg-white/10 rounded-2xl p-5 text-left">
            <p className="text-sm font-semibold text-white mb-3">What you get for FREE:</p>
            {['Course browsing & demos', 'Career counseling session', 'Placement assistance info', 'Community access'].map(feat => (
              <div key={feat} className="flex items-center gap-2 text-blue-100 text-sm mb-2">
                <div className="w-4 h-4 rounded-full bg-green-400/30 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                </div>
                {feat}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-white dark:bg-gray-950 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md py-8"
        >
          <Link to="/" className="flex items-center gap-3 mb-10 lg:hidden">
            <img src="/logo.png" alt="AuraLearns" className="w-10 h-10 object-contain" />
            <span className="font-display font-bold text-xl text-gray-900 dark:text-white">AURA<span className="text-primary-600">LEARNS</span></span>
          </Link>

          <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-2">Create Account</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Join AuraLearns and start your tech career journey today.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name *</label>
              <input {...register('full_name', { required: true, minLength: 2 })} placeholder="Your full name" className="input-field" />
              {errors.full_name && <p className="text-red-500 text-xs mt-1">Name must be at least 2 characters</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email Address *</label>
              <input {...register('email', { required: true, pattern: /^\S+@\S+$/i })} type="email" placeholder="your@email.com" className="input-field" />
              {errors.email && <p className="text-red-500 text-xs mt-1">Valid email required</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Password *</label>
              <div className="relative">
                <input
                  {...register('password', { required: true, minLength: 6 })}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Minimum 6 characters"
                  className="input-field pr-11"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">Password must be at least 6 characters</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Confirm Password *</label>
              <input
                {...register('confirm_password', { required: true, validate: v => v === password || 'Passwords do not match' })}
                type={showPassword ? 'text' : 'password'}
                placeholder="Re-enter your password"
                className="input-field"
              />
              {errors.confirm_password && <p className="text-red-500 text-xs mt-1">{errors.confirm_password.message || 'Required'}</p>}
            </div>
            <p className="text-xs text-gray-500">
              By creating an account, you agree to our{' '}
              <Link to="#" className="text-primary-600 dark:text-primary-400 hover:underline">Terms of Service</Link>{' '}
              and{' '}
              <Link to="#" className="text-primary-600 dark:text-primary-400 hover:underline">Privacy Policy</Link>.
            </p>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 text-base">
              {loading ? <Loader size={18} className="animate-spin" /> : <UserPlus size={18} />}
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">Sign In</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
