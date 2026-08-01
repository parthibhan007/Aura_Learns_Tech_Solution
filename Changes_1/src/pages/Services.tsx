import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CircleCheck as CheckCircle, Globe, Monitor, Smartphone, Code, Zap, Cloud, Brain, ChartBar as BarChart3, Lightbulb } from 'lucide-react';
import { SERVICES } from '../lib/data';

const ICON_MAP: Record<string, React.ElementType> = {
  Globe, Monitor, Smartphone, Code, Plug: Zap, Cloud, Brain, BarChart3, Lightbulb
};

const fd = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

export default function Services() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div {...fd}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-blue-200 text-sm font-semibold mb-4">Software Services</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              We Build Digital <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">Excellence</span>
            </h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              From custom websites to enterprise AI solutions — AuraLearns delivers world-class software that drives real business growth.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" className="w-full fill-white dark:fill-gray-950">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fd} className="text-center mb-14">
            <h2 className="section-title">Our Software Services</h2>
            <p className="section-subtitle">Comprehensive technology solutions tailored to your business needs.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => {
              const Icon = ICON_MAP[service.icon] || Globe;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 hover:border-primary-200 dark:hover:border-primary-700 hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={26} className="text-white" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white text-xl mb-3">{service.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-5">{service.description}</p>
                  <ul className="space-y-2 mb-5">
                    {service.benefits.map(benefit => (
                      <li key={benefit} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <CheckCircle size={14} className="text-green-500 shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:gap-2.5 transition-all">
                    Get Started <ArrowRight size={14} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Us for Services */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div {...fd}>
              <h2 className="section-title text-left">Why Choose AuraLearns for Software Development?</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                We combine deep technical expertise with a thorough understanding of business needs to deliver solutions that actually work in the real world.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Projects Delivered', value: '50+' },
                  { label: 'Happy Clients', value: '40+' },
                  { label: 'Technologies Used', value: '30+' },
                  { label: 'Support Hours', value: '24/7' },
                ].map(s => (
                  <div key={s.label} className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center border border-gray-100 dark:border-gray-700">
                    <div className="text-2xl font-bold text-primary-600 dark:text-primary-400 font-display">{s.value}</div>
                    <div className="text-sm text-gray-500">{s.label}</div>
                  </div>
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
                { title: 'End-to-End Development', desc: 'From design to deployment, we handle everything so you can focus on your business.' },
                { title: 'Agile Methodology', desc: 'Iterative development with regular demos and feedback cycles for better outcomes.' },
                { title: 'Quality Assurance', desc: 'Rigorous testing at every stage to ensure bug-free, performant applications.' },
                { title: 'Post-Launch Support', desc: 'Dedicated 6-month post-launch support and maintenance for all projects.' },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700"
                >
                  <div className="w-2 h-2 rounded-full bg-primary-500 shrink-0 mt-2" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-900 to-gray-950">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div {...fd}>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Ready to Build Something Amazing?</h2>
            <p className="text-blue-200 mb-8 text-lg">Let's discuss your project and create a solution that drives real business results.</p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
              Start Your Project <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
