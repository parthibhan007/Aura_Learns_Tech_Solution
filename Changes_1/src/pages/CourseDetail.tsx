import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Star, CircleCheck as CheckCircle, Users, ArrowLeft, ArrowRight, BookOpen, Award, Briefcase, ChevronDown } from 'lucide-react';
import { COURSES, TRAINERS } from '../lib/data';
import EnrollmentModal from '../components/ui/EnrollmentModal';

export default function CourseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const course = COURSES.find(c => c.slug === slug);
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [openModule, setOpenModule] = useState<number | null>(0);

  if (!course) {
    return (
      <div className="pt-32 text-center min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Course Not Found</h2>
        <Link to="/courses" className="btn-primary">Back to Courses</Link>
      </div>
    );
  }

  const trainer = TRAINERS[0];

  const BENEFITS = [
    { icon: BookOpen, title: 'Live Training', desc: 'Interactive live sessions with Q&A' },
    { icon: Briefcase, title: 'Real Projects', desc: 'Work on industry-grade projects' },
    { icon: Users, title: 'Resume Building', desc: 'Professional resume crafting' },
    { icon: Star, title: 'Mock Interviews', desc: 'Practice with industry experts' },
    { icon: CheckCircle, title: 'Placement Support', desc: '100% placement assistance' },
    { icon: Award, title: 'Certification', desc: 'Globally recognized certificate' },
  ];

  return (
    <div className="pt-16">
      <EnrollmentModal isOpen={enrollOpen} onClose={() => setEnrollOpen(false)} preselectedCourse={course.title} />

      {/* Banner */}
      <section className="relative h-80 md:h-96 overflow-hidden">
        <img src={course.image_url} alt={course.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 to-gray-950/50" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
            <Link to="/courses" className="inline-flex items-center gap-2 text-blue-300 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft size={16} /> Back to Courses
            </Link>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="px-3 py-1 rounded-lg bg-primary-600 text-white text-xs font-medium">{course.category}</span>
              <span className={`px-3 py-1 rounded-lg text-xs font-medium ${
                course.level === 'Beginner' ? 'bg-green-500' :
                course.level === 'Intermediate' ? 'bg-yellow-500' : 'bg-red-500'
              } text-white`}>{course.level}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">{course.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
              <span className="flex items-center gap-1.5"><Clock size={14} /> {course.duration}</span>
              <span className="flex items-center gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={13} className="fill-current" />)}
                <span className="text-gray-300 ml-1">4.9 (200+ reviews)</span>
              </span>
              <span className="text-2xl font-bold text-primary-300">{course.fee_display}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-4">Course Overview</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{course.description}</p>
            </div>

            {/* What You'll Learn */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-4">What You'll Learn</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {course.features.map(feat => (
                  <div key={feat} className="flex items-start gap-2">
                    <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-5">Course Curriculum</h2>
              <div className="space-y-3">
                {course.modules.map((mod, i) => (
                  <div key={i} className="border border-gray-100 dark:border-gray-700 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setOpenModule(openModule === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-bold flex items-center justify-center">{i + 1}</span>
                        <div>
                          <div className="text-xs text-gray-500">{mod.name}</div>
                          <div className="font-semibold text-gray-900 dark:text-white text-sm">{mod.title}</div>
                        </div>
                      </div>
                      <ChevronDown size={18} className={`text-gray-400 transition-transform ${openModule === i ? 'rotate-180' : ''}`} />
                    </button>
                    {openModule === i && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="px-4 pb-4"
                      >
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100 dark:border-gray-700">
                          {mod.topics.map(topic => (
                            <div key={topic} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                              {topic}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-5">Program Benefits</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {BENEFITS.map(b => (
                  <div key={b.title} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <div className="w-9 h-9 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
                      <b.icon size={18} className="text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white text-sm">{b.title}</div>
                      <div className="text-xs text-gray-500">{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trainer */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-5">Your Trainer</h2>
              <div className="flex items-start gap-5">
                <img src={trainer.photo_url} alt={trainer.name} className="w-20 h-20 rounded-2xl object-cover shrink-0" />
                <div>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg">{trainer.name}</h3>
                  <p className="text-primary-600 dark:text-primary-400 text-sm mb-1">{trainer.designation}</p>
                  <p className="text-gray-500 text-sm mb-3">{trainer.experience} Experience</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{trainer.bio}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-xl overflow-hidden">
              <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 font-display mb-1">{course.fee_display}</div>
                <p className="text-gray-500 text-sm">One-time payment · EMI Available</p>
              </div>
              <div className="p-6 space-y-4">
                <button onClick={() => setEnrollOpen(true)} className="btn-primary w-full text-base py-3.5">
                  Enroll Now
                </button>
                <Link to="/contact" className="btn-outline w-full text-base py-3.5 text-center block">
                  Get Free Counselling
                </Link>
                <div className="space-y-3 pt-2">
                  {[
                    { label: 'Duration', value: course.duration },
                    { label: 'Level', value: course.level },
                    { label: 'Modules', value: `${course.modules.length} Modules` },
                    { label: 'Certificate', value: 'Yes, Included' },
                    { label: 'Placement', value: '100% Support' },
                  ].map(item => (
                    <div key={item.label} className="flex items-center justify-between text-sm border-b border-gray-50 dark:border-gray-700 pb-2">
                      <span className="text-gray-500">{item.label}</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{item.value}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-3">
                  <p className="text-xs font-medium text-gray-500 mb-2">Batch Timings</p>
                  <div className="space-y-2">
                    {course.batch_timings.map(bt => (
                      <div key={bt} className="text-xs bg-gray-50 dark:bg-gray-800 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300">
                        {bt}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Courses */}
        <div className="mt-16">
          <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6">Related Courses</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COURSES.filter(c => c.id !== course.id && c.category === course.category).slice(0, 3).map(c => (
              <Link key={c.id} to={`/courses/${c.slug}`} className="group flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-700 transition-all">
                <img src={c.image_url} alt={c.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{c.title}</h3>
                  <p className="text-xs text-gray-500">{c.duration} · {c.fee_display}</p>
                </div>
                <ArrowRight size={16} className="ml-auto text-gray-400 group-hover:text-primary-500 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
