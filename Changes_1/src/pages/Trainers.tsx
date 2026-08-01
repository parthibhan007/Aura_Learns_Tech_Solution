import { motion } from 'framer-motion';
import { Linkedin, Star, Award } from 'lucide-react';
import { TRAINERS } from '../lib/data';

const fd = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

export default function Trainers() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div {...fd}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-blue-200 text-sm font-semibold mb-4">Our Trainers</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Learn From the <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">Best in the Industry</span>
            </h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Our trainers are working professionals with 7-15+ years of experience at top tech companies who bring real-world knowledge to every session.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" className="w-full fill-white dark:fill-gray-950">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TRAINERS.map((trainer, i) => (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={trainer.photo_url}
                    alt={trainer.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-display font-bold text-lg">{trainer.name}</h3>
                    <p className="text-blue-300 text-sm">{trainer.designation}</p>
                  </div>
                  <div className="absolute top-4 right-4">
                    <a href={trainer.linkedin_url} className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center hover:bg-blue-700 transition-colors">
                      <Linkedin size={16} className="text-white" />
                    </a>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1 text-yellow-500">
                      {[...Array(5)].map((_, j) => <Star key={j} size={13} className="fill-current" />)}
                    </div>
                    <span className="text-sm text-gray-500">{trainer.experience} Experience</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{trainer.bio}</p>
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {trainer.skills.map(skill => (
                        <span key={skill} className="px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 text-xs font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Certifications</p>
                    <div className="space-y-1.5">
                      {trainer.certifications.slice(0, 2).map(cert => (
                        <div key={cert} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                          <Award size={12} className="text-yellow-500 shrink-0" />
                          {cert}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                    <p className="text-xs text-gray-500">Teaches: <span className="font-semibold text-gray-700 dark:text-gray-300">{trainer.courses.join(', ')}</span></p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join As Trainer */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div {...fd}>
            <h2 className="section-title">Are You an Industry Expert?</h2>
            <p className="section-subtitle mb-8">
              Join our team of world-class trainers and help shape the next generation of tech professionals. We offer competitive compensation and flexible schedules.
            </p>
            <a href="mailto:auralearns.tech@gmail.com" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
              Apply to Teach at AuraLearns
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
