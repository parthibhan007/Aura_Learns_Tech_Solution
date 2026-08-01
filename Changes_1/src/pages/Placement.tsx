import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, Award, CircleCheck as CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PLACED_STUDENTS, HIRING_PARTNERS } from '../lib/data';
import AnimatedCounter from '../components/ui/AnimatedCounter';

const PROCESS_STEPS = [
  { step: '01', title: 'Resume Building', desc: 'Professional resume crafted by career experts tailored for top tech companies.' },
  { step: '02', title: 'LinkedIn Optimization', desc: 'LinkedIn profile optimized to attract recruiters and opportunities.' },
  { step: '03', title: 'Technical Training', desc: 'DSA, system design, and domain-specific interview preparation.' },
  { step: '04', title: 'Mock Interviews', desc: '5+ mock interviews with industry professionals and detailed feedback.' },
  { step: '05', title: 'Job Applications', desc: 'Active job referrals to 50+ partner companies and job portals.' },
  { step: '06', title: 'Placement & Beyond', desc: 'Offer negotiation guidance and post-placement mentorship.' },
];

const fd = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

export default function Placement() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div {...fd}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-blue-200 text-sm font-semibold mb-4">Placements</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              We Don't Just Train,<br />
              <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">We Place You</span>
            </h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Our dedicated placement team works tirelessly to ensure every AuraLearns graduate lands their dream job.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" className="w-full fill-white dark:fill-gray-950">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, label: 'Students Trained', value: 5000, suffix: '+', color: 'text-blue-500' },
              { icon: TrendingUp, label: 'Students Placed', value: 4750, suffix: '+', color: 'text-green-500' },
              { icon: DollarSign, label: 'Highest Package', value: 28, suffix: ' LPA', color: 'text-yellow-500' },
              { icon: Award, label: 'Average Package', value: 7, suffix: ' LPA', color: 'text-purple-500' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 text-center border border-gray-100 dark:border-gray-700"
              >
                <stat.icon size={30} className={`mx-auto mb-3 ${stat.color}`} />
                <div className="text-3xl font-bold text-gray-900 dark:text-white font-display mb-1">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Placement Process */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fd} className="text-center mb-14">
            <h2 className="section-title">Our Placement Process</h2>
            <p className="section-subtitle">A proven 6-step process that has helped 95% of our students get placed.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-700 transition-colors group"
              >
                <div className="text-5xl font-bold text-primary-100 dark:text-primary-900/50 font-display mb-3 group-hover:text-primary-200 transition-colors">{step.step}</div>
                <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Placed Students */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fd} className="text-center mb-14">
            <h2 className="section-title">Success Stories</h2>
            <p className="section-subtitle">Real students. Real companies. Real success.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLACED_STUDENTS.map((student, i) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-white font-bold text-xl flex items-center justify-center mx-auto mb-3">
                  {student.name.charAt(0)}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-0.5">{student.name}</h3>
                <p className="text-xs text-gray-500 mb-2">{student.course}</p>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-3 border border-gray-100 dark:border-gray-600">
                  <div className="font-bold text-primary-600 dark:text-primary-400 text-sm">{student.company}</div>
                  <div className="text-green-600 dark:text-green-400 font-semibold text-sm">{student.package}</div>
                  <div className="text-xs text-gray-400">{student.year}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Partners */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fd} className="text-center mb-12">
            <h2 className="section-title">Our Hiring Partners</h2>
            <p className="section-subtitle">50+ companies trust AuraLearns graduates.</p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4">
            {HIRING_PARTNERS.map((partner, i) => (
              <motion.div
                key={partner}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="px-6 py-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold text-sm hover:border-primary-300 dark:hover:border-primary-600 hover:text-primary-600 dark:hover:text-primary-400 transition-all"
              >
                {partner}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div {...fd}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-semibold mb-6">
              <CheckCircle size={16} /> 95% Placement Rate
            </div>
            <h2 className="section-title mb-4">Your Dream Job is Waiting</h2>
            <p className="section-subtitle mb-8">Join AuraLearns and let our placement team help you land in top companies with great packages.</p>
            <Link to="/courses" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
              Start Your Journey <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
