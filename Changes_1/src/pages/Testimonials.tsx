import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../lib/data';
import { Link } from 'react-router-dom';

const fd = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

export default function Testimonials() {
  const [featured, setFeatured] = useState(0);

  const prev = () => setFeatured(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setFeatured(i => (i + 1) % TESTIMONIALS.length);
  const current = TESTIMONIALS[featured];

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div {...fd}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-blue-200 text-sm font-semibold mb-4">Testimonials</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Words From Our <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">Students</span>
            </h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Don't just take our word for it — hear directly from the students whose lives and careers we've transformed.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" className="w-full fill-white dark:fill-gray-950">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* Featured Testimonial Slider */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-5xl mx-auto px-4">
          <div className="relative bg-gradient-to-br from-primary-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 rounded-3xl p-8 md:p-12 border border-primary-100 dark:border-gray-700 overflow-hidden">
            <Quote className="absolute top-8 right-8 text-primary-200 dark:text-primary-800" size={60} />
            <motion.div
              key={featured}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative z-10"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(current.rating)].map((_, i) => <Star key={i} size={20} className="text-yellow-500 fill-yellow-500" />)}
              </div>
              <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-200 italic leading-relaxed mb-8">
                "{current.review}"
              </p>
              <div className="flex items-center gap-4">
                <img src={current.student_photo} alt={current.student_name} className="w-14 h-14 rounded-full object-cover border-2 border-primary-200" />
                <div>
                  <div className="font-display font-bold text-gray-900 dark:text-white">{current.student_name}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{current.course_name}</div>
                  {current.company_placed && (
                    <div className="text-sm font-semibold text-primary-600 dark:text-primary-400">Placed at {current.company_placed}</div>
                  )}
                </div>
              </div>
            </motion.div>
            <div className="flex items-center gap-3 mt-8">
              <button onClick={prev} className="w-10 h-10 rounded-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-primary-50 dark:hover:bg-gray-600 transition-colors">
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setFeatured(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${i === featured ? 'w-6 bg-primary-600' : 'w-2 bg-gray-300 dark:bg-gray-600'}`}
                  />
                ))}
              </div>
              <button onClick={next} className="w-10 h-10 rounded-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-primary-50 dark:hover:bg-gray-600 transition-colors">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fd} className="text-center mb-12">
            <h2 className="section-title">All Reviews</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={14} className="text-yellow-500 fill-yellow-500" />)}
                </div>
                <Quote size={24} className="text-primary-200 dark:text-primary-800 mb-2" />
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-5 line-clamp-4">"{t.review}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <img src={t.student_photo} alt={t.student_name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.student_name}</div>
                    <div className="text-xs text-gray-500">{t.course_name}</div>
                    {t.company_placed && (
                      <div className="text-xs font-semibold text-primary-600 dark:text-primary-400">@ {t.company_placed}</div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div {...fd}>
            <div className="flex items-center justify-center gap-2 mb-3">
              {[...Array(5)].map((_, i) => <Star key={i} size={32} className="text-yellow-500 fill-yellow-500" />)}
            </div>
            <div className="text-5xl font-bold text-gray-900 dark:text-white font-display mb-2">4.9 / 5.0</div>
            <p className="text-gray-600 dark:text-gray-400 mb-8">Based on 1,200+ verified student reviews</p>
            <Link to="/courses" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
              Start Your Journey Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
