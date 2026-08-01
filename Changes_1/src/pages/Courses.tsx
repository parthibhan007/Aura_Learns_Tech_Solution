import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, Clock, Star, ArrowRight } from 'lucide-react';
import { COURSES } from '../lib/data';
import EnrollmentModal from '../components/ui/EnrollmentModal';

const CATEGORIES = ['All', 'Development', 'Testing', 'DevOps', 'Security', 'Data', 'AI/ML', 'Automation'];
const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function Courses() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');

  const filtered = useMemo(() => COURSES.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || c.category === category;
    const matchLevel = level === 'All' || c.level === level;
    return matchSearch && matchCat && matchLevel;
  }), [search, category, level]);

  const handleEnroll = (title: string) => {
    setSelectedCourse(title);
    setEnrollOpen(true);
  };

  return (
    <div className="pt-16">
      <EnrollmentModal isOpen={enrollOpen} onClose={() => setEnrollOpen(false)} preselectedCourse={selectedCourse} />

      {/* Hero */}
      <section className="relative py-24 hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-blue-200 text-sm font-semibold mb-4">Our Programs</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Explore Our Courses</h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              10+ industry-oriented programs designed by experts to launch and accelerate your tech career.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" className="w-full fill-white dark:fill-gray-950">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-5 mb-10 border border-gray-100 dark:border-gray-700">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search courses..."
                  className="input-field pl-11"
                />
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Filter size={16} className="text-gray-400" />
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      category === cat
                        ? 'bg-primary-600 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-600 hover:border-primary-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                {LEVELS.map(lv => (
                  <button
                    key={lv}
                    onClick={() => setLevel(lv)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      level === lv
                        ? 'bg-primary-600 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-600 hover:border-primary-300'
                    }`}
                  >
                    {lv}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <p className="text-gray-600 dark:text-gray-400 text-sm">Showing <strong>{filtered.length}</strong> courses</p>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No courses found</h3>
              <p className="text-gray-500">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((course, i) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden card-hover shadow-sm"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.image_url}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute top-3 right-3">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                        course.level === 'Beginner' ? 'bg-green-500' :
                        course.level === 'Intermediate' ? 'bg-yellow-500' : 'bg-red-500'
                      } text-white`}>
                        {course.level}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <span className="px-2.5 py-1 rounded-lg bg-primary-600 text-white text-xs font-medium">{course.category}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg mb-2">{course.title}</h3>
                    <div className="flex items-center gap-1 text-yellow-500 mb-3">
                      {[...Array(5)].map((_, j) => <Star key={j} size={13} className="fill-current" />)}
                      <span className="text-xs text-gray-500 ml-1">(4.9 · 200+ reviews)</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{course.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {course.features.slice(0, 3).map(f => (
                        <span key={f} className="px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 text-xs">
                          {f}
                        </span>
                      ))}
                      {course.features.length > 3 && (
                        <span className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-500 text-xs">+{course.features.length - 3} more</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between mb-4 text-sm">
                      <span className="flex items-center gap-1.5 text-gray-500">
                        <Clock size={14} /> {course.duration}
                      </span>
                      <span className="font-bold text-primary-600 dark:text-primary-400 text-lg">{course.fee_display}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEnroll(course.title)}
                        className="flex-1 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold transition-colors"
                      >
                        Enroll Now
                      </button>
                      <Link
                        to={`/courses/${course.slug}`}
                        className="flex-1 py-2.5 rounded-xl border border-primary-200 dark:border-primary-700 text-primary-600 dark:text-primary-400 text-sm font-semibold text-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors flex items-center justify-center gap-1"
                      >
                        Details <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
