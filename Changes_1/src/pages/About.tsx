import { motion } from 'framer-motion';
import { Target, Eye, Heart, Award, Users, Zap, Globe, TrendingUp, CircleCheck as CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const VALUES = [
  { icon: Target, title: 'Excellence', desc: 'We strive for the highest quality in every course, mentoring session, and software project we deliver.' },
  { icon: Heart, title: 'Student First', desc: 'Every decision we make is driven by what benefits our students and helps them achieve their career goals.' },
  { icon: Zap, title: 'Innovation', desc: 'We continuously update our curriculum to reflect the latest technologies and industry trends.' },
  { icon: Users, title: 'Community', desc: 'We foster a supportive learning community where students grow together and help each other succeed.' },
];

const TIMELINE = [
  { year: '2026', title: 'AuraLearns Founded', desc: 'Started with a vision to bridge the skill gap between academia and industry.' },
  { year: '2026 Q2', title: 'First Batch Completed', desc: 'Successfully trained our first batch of 30 students with 100% placement.' },
  { year: '2026 Q3', title: '500 Students Trained', desc: 'Reached the milestone of 500+ trained professionals across multiple courses.' },
  { year: '2026 Q4', title: '5000+ Students & Expanding', desc: 'Now serving 5000+ students with 10+ courses and expanding our software services division.' },
];

const WHY_FEATURES = [
  'Industry Expert Trainers with 7-15+ years experience',
  'Live, hands-on training with real-world projects',
  'Small batch sizes for personalized attention',
  '100% placement assistance with top companies',
  'Flexible batch timings (Morning, Evening, Weekend)',
  'Globally recognized certification programs',
  'Lifetime access to course materials and recordings',
  'One-on-one career mentoring sessions',
  'Resume building and LinkedIn profile optimization',
  'Mock interviews with industry professionals',
];

const fd = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

export default function About() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fd}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-blue-200 text-sm font-semibold mb-4">About AuraLearns</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Empowering Careers,<br />
              <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">Delivering Excellence</span>
            </h1>
            <p className="text-blue-100 text-lg max-w-3xl mx-auto">
              AuraLearns is a professional training institute and software development company dedicated to bridging the gap between education and industry.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" className="w-full fill-white dark:fill-gray-950">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div {...fd}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold mb-4">Who We Are</span>
              <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-6">
                More Than a Training Institute
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                AuraLearns was founded with a singular mission: to create industry-ready professionals who can hit the ground running from day one. We combine rigorous technical training with practical project experience and dedicated placement support.
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                In addition to our training programs, we operate a full-service software development division, delivering cutting-edge websites, web applications, mobile apps, AI solutions, and cloud infrastructure to businesses across India and globally.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { num: '5000+', label: 'Students Trained' },
                  { num: '100+', label: 'Batches Completed' },
                  { num: '50+', label: 'Projects Delivered' },
                  { num: '95%', label: 'Placement Rate' },
                ].map(s => (
                  <div key={s.label} className="bg-primary-50 dark:bg-gray-800 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-primary-600 dark:text-primary-400 font-display">{s.num}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{s.label}</div>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2">Get Free Consultation</Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="AuraLearns team"
                className="rounded-2xl shadow-2xl w-full h-[480px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fd} className="text-center mb-14">
            <h2 className="section-title">Vision & Mission</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div {...fd} className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-5">
                <Eye size={28} className="text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-4">Our Vision</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To become India's most trusted and impactful training institute, empowering every student with the skills, confidence, and network needed to lead in the global technology landscape.
              </p>
            </motion.div>
            <motion.div {...fd} className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-5">
                <Target size={28} className="text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-4">Our Mission</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To provide world-class, industry-aligned training that bridges the gap between education and employment, while delivering innovative software solutions that help businesses grow and scale.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fd} className="text-center mb-14">
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">The principles that guide everything we do at AuraLearns.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-700 transition-colors"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4">
                  <v.icon size={26} className="text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="font-display font-bold text-gray-900 dark:text-white mb-2">{v.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose AuraLearns */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div {...fd}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold mb-4">Why Choose Us</span>
              <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-6">
                The AuraLearns Difference
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WHY_FEATURES.map((feat, i) => (
                  <motion.div
                    key={feat}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-2"
                  >
                    <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{feat}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {[
                { icon: Award, title: 'Certified Excellence', value: '10+ Certifications', color: 'text-yellow-500' },
                { icon: Globe, title: 'Industry Connections', value: '50+ Hiring Partners', color: 'text-blue-500' },
                { icon: TrendingUp, title: 'Placement Rate', value: '95% Success Rate', color: 'text-green-500' },
                { icon: Users, title: 'Student Community', value: '5000+ Alumni Network', color: 'text-purple-500' },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-5 p-5 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-gray-700 flex items-center justify-center shrink-0">
                    <item.icon size={26} className={item.color} />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-gray-900 dark:text-white font-display">{item.value}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{item.title}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fd} className="text-center mb-14">
            <h2 className="section-title">Our Journey</h2>
            <p className="section-subtitle">A story of passion, persistence, and purpose.</p>
          </motion.div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-0.5 top-0 bottom-0 w-0.5 bg-primary-200 dark:bg-primary-800 hidden md:block" />
            <div className="space-y-10">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className={`flex gap-8 items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="flex-1 md:text-right">
                    {i % 2 === 0 ? (
                      <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                        <div className="text-primary-600 dark:text-primary-400 font-bold text-sm mb-1">{item.year}</div>
                        <h3 className="font-display font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                      </div>
                    ) : <div className="hidden md:block" />}
                  </div>
                  <div className="hidden md:flex w-4 h-4 rounded-full bg-primary-600 border-4 border-white dark:border-gray-950 z-10 shrink-0" />
                  <div className="flex-1">
                    {i % 2 !== 0 ? (
                      <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                        <div className="text-primary-600 dark:text-primary-400 font-bold text-sm mb-1">{item.year}</div>
                        <h3 className="font-display font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                      </div>
                    ) : <div className="hidden md:block" />}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
