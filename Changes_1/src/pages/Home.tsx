import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Users, BookOpen, Star, TrendingUp, ArrowRight, CircleCheck as CheckCircle, Award, Clock, Shield, Zap, Globe, Brain, ChartBar as BarChart3, Code, Smartphone, Cloud, Lightbulb, CirclePlay as PlayCircle } from 'lucide-react';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import EnrollmentModal from '../components/ui/EnrollmentModal';
import { COURSES, TESTIMONIALS, SERVICES } from '../lib/data';

const STATS = [
  { icon: Users, label: 'Students Trained', value: 35, suffix: '+' },
  { icon: BookOpen, label: 'Batches Completed', value: 3, suffix: '' },
  { icon: GraduationCap, label: 'Professional Courses', value: 10, suffix: '+' },
  { icon: Star, label: 'Student Satisfaction', value: 95, suffix: '%' },
  { icon: TrendingUp, label: 'Projects Delivered', value: 50, suffix: '+' },
];

const FEATURES = [
  { icon: Award, title: 'Industry Expert Trainers', desc: 'Learn from professionals with 7-15+ years of real-world industry experience.' },
  { icon: Code, title: 'Real-Time Projects', desc: 'Work on live projects that mirror actual industry scenarios and challenges.' },
  { icon: TrendingUp, title: 'Placement Assistance', desc: '100% placement support with resume building, mock interviews, and job referrals.' },
  { icon: Shield, title: 'Certification Programs', desc: 'Earn globally recognized certificates that boost your professional profile.' },
  { icon: Zap, title: 'Career Guidance', desc: 'One-on-one mentoring sessions to help you navigate your tech career path.' },
  { icon: Clock, title: 'Flexible Learning', desc: 'Morning, evening, and weekend batches to fit your schedule perfectly.' },
];

const SERVICE_ICONS: Record<string, React.ElementType> = {
  Globe, Monitor: Globe, Smartphone, Code, Plug: Zap, Cloud, Brain, BarChart3, Lightbulb
};

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function Home() {
  const [enrollOpen, setEnrollOpen] = useState(false);

  return (
    <div>
      <EnrollmentModal isOpen={enrollOpen} onClose={() => setEnrollOpen(false)} />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-30" />
        {/* Floating orbs */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary-700/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-medium mb-6"
              >
                <Star size={14} className="text-yellow-400 fill-yellow-400" />
                India's #1 Industry-Oriented Training Institute
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
                Build Your Future{' '}
                <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
                  With AuraLearns
                </span>
              </h1>

              <p className="text-lg text-blue-100 mb-8 leading-relaxed max-w-lg">
                Industry-Oriented Training Programs, Software Development Services, and Career Growth Solutions.{' '}
                <span className="font-semibold text-white">Learn Today, Lead Tomorrow.</span>
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Link to="/courses" className="inline-flex items-center gap-2 btn-primary text-base px-8 py-4">
                  Explore Courses <ArrowRight size={18} />
                </Link>
                <button
                  onClick={() => setEnrollOpen(true)}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all duration-300"
                >
                  <PlayCircle size={18} /> Get Free Consultation
                </button>
              </div>

              <div className="flex flex-wrap gap-6">
                {['Live Training', 'Real Projects', '100% Placement Support'].map(tag => (
                  <div key={tag} className="flex items-center gap-2 text-blue-200 text-sm">
                    <CheckCircle size={16} className="text-green-400" />
                    {tag}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero stats card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:grid grid-cols-2 gap-4"
            >
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className={`glass-card rounded-2xl p-6 text-center ${i === 4 ? 'col-span-2' : ''}`}
                >
                  <stat.icon className="mx-auto mb-3 text-primary-300" size={28} />
                  <div className="text-3xl font-bold text-white font-display mb-1">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-blue-200">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" className="w-full text-white dark:text-gray-950 fill-current">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
          </svg>
        </div>
      </section>

      {/* Mobile Stats */}
      <section className="lg:hidden py-10 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {STATS.map(stat => (
            <div key={stat.label} className="bg-primary-50 dark:bg-gray-800 rounded-2xl p-4 text-center">
              <stat.icon className="mx-auto mb-2 text-primary-600" size={22} />
              <div className="text-2xl font-bold text-gray-900 dark:text-white font-display">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold mb-4">
              Our Programs
            </span>
            <h2 className="section-title">Industry-Leading Courses</h2>
            <p className="section-subtitle">
              Choose from 10+ professionally designed courses crafted by industry experts to launch and accelerate your tech career.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {COURSES.slice(0, 6).map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden card-hover shadow-sm"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={course.image_url}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-primary-600 text-white text-xs font-medium">{course.category}</span>
                    <span className="px-2.5 py-1 rounded-lg bg-black/50 text-white text-xs font-medium">{course.level}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg mb-1">{course.title}</h3>
                  <div className="flex items-center gap-1 text-yellow-500 mb-2">
                    {[...Array(5)].map((_, j) => <Star key={j} size={13} className="fill-current" />)}
                    <span className="text-xs text-gray-500 ml-1">(4.9)</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{course.description}</p>
                  <div className="flex items-center justify-between mb-4 text-sm">
                    <span className="flex items-center gap-1.5 text-gray-500">
                      <Clock size={14} /> {course.duration}
                    </span>
                    <span className="font-bold text-primary-600 dark:text-primary-400 text-base">{course.fee_display}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEnrollOpen(true)}
                      className="flex-1 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold transition-colors"
                    >
                      Enroll Now
                    </button>
                    <Link
                      to={`/courses/${course.slug}`}
                      className="flex-1 py-2.5 rounded-xl border border-primary-200 dark:border-primary-700 text-primary-600 dark:text-primary-400 text-sm font-semibold text-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/courses" className="btn-outline inline-flex items-center gap-2">
              View All 10 Courses <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose AuraLearns */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div {...fadeInUp}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold mb-4">
                Why AuraLearns
              </span>
              <h2 className="section-title text-left">Your Success Is Our <span className="gradient-text">Mission</span></h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                At AuraLearns, we don't just teach technology — we build careers. Our comprehensive approach combines cutting-edge curriculum, expert mentorship, and real-world project experience to ensure you're industry-ready from day one.
              </p>
              <div className="space-y-4 mb-8">
                {FEATURES.map((feat, i) => (
                  <motion.div
                    key={feat.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-700 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
                      <feat.icon size={20} className="text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-0.5">{feat.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{feat.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <Link to="/about" className="btn-primary inline-flex items-center gap-2">
                Learn More About Us <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Students learning at AuraLearns"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass-card rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center">
                        <TrendingUp size={22} className="text-white" />
                      </div>
                      <div>
                        <div className="text-white font-bold text-lg">95% Placement Rate</div>
                        <div className="text-blue-200 text-sm">Students placed in top companies</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decoration */}
              <div className="absolute -top-6 -right-6 w-36 h-36 bg-primary-200 dark:bg-primary-800/30 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-blue-200 dark:bg-blue-900/30 rounded-full blur-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold mb-4">
              Software Services
            </span>
            <h2 className="section-title">We Build. You Grow.</h2>
            <p className="section-subtitle">
              Beyond training, AuraLearns delivers enterprise-grade software solutions for businesses of all sizes.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {SERVICES.slice(0, 6).map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-700 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Globe size={22} className="text-white" />
                </div>
                <h3 className="font-display font-bold text-gray-900 dark:text-white mb-2">{service.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{service.description}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/services" className="btn-outline inline-flex items-center gap-2">
              Explore All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-primary-900 via-navy-900 to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-blue-200 text-sm font-semibold mb-4">
              Student Stories
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">What Our Students Say</h2>
            <p className="text-blue-200 max-w-2xl mx-auto">
              Real success stories from real students who transformed their careers with AuraLearns.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.slice(0, 3).map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/15 transition-colors"
              >
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-blue-100 text-sm leading-relaxed mb-5">"{t.review}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.student_photo}
                    alt={t.student_name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-white text-sm">{t.student_name}</div>
                    <div className="text-xs text-blue-300">{t.course_name} · {t.company_placed}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/testimonials" className="inline-flex items-center gap-2 text-white border border-white/30 px-6 py-3 rounded-xl hover:bg-white/10 transition-colors font-medium">
              Read More Stories <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="section-title mb-4">Ready to Start Your Journey?</h2>
            <p className="section-subtitle mb-8">
              Join 5000+ students who transformed their careers with AuraLearns. Get a free consultation today!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button onClick={() => setEnrollOpen(true)} className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
                Enroll Now — It's Free to Apply! <ArrowRight size={18} />
              </button>
              <Link to="/contact" className="btn-outline inline-flex items-center gap-2 text-base px-8 py-4">
                Talk to an Expert
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
