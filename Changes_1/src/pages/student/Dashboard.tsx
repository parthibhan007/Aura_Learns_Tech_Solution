import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, BookOpen, User, Clock, Award, Bell, LogOut, TrendingUp, CircleCheck as CheckCircle, Calendar, Menu, X, Star } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import { COURSES } from '../../lib/data';
import toast from 'react-hot-toast';

const SAMPLE_ENROLLED = [COURSES[0], COURSES[2]];

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: BookOpen, label: 'My Courses', id: 'courses' },
  { icon: User, label: 'Profile', id: 'profile' },
  { icon: Calendar, label: 'Batch Details', id: 'batch' },
  { icon: Award, label: 'Certificates', id: 'certificates' },
  { icon: Bell, label: 'Notifications', id: 'notifications' },
];

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, profile, signOut } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    toast.success('Signed out successfully');
    navigate('/');
  };

  const initials = profile?.full_name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-700 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-5 border-b border-gray-100 dark:border-gray-700">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="AuraLearns" className="w-9 h-9 object-contain" />
            <div>
              <div className="font-display font-bold text-sm text-gray-900 dark:text-white">AURA<span className="text-primary-600">LEARNS</span></div>
              <div className="text-xs text-gray-500">Student Portal</div>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {SIDEBAR_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 dark:border-gray-700 space-y-3">
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <div className="w-9 h-9 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-gray-900 dark:text-white truncate">{profile?.full_name || 'Student'}</div>
              <div className="text-xs text-gray-500 truncate">{user?.email}</div>
            </div>
          </div>
          <button onClick={handleSignOut} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main content */}
      <div className="flex-1 lg:ml-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-gray-900/95 backdrop-blur border-b border-gray-100 dark:border-gray-700 px-6 h-16 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <h1 className="font-display font-bold text-gray-900 dark:text-white flex-1 capitalize">
            {activeTab === 'dashboard' ? 'My Dashboard' : activeTab.replace('-', ' ')}
          </h1>
          <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Bell size={18} className="text-gray-500 cursor-pointer" />
        </header>

        <main className="p-6">
          {activeTab === 'dashboard' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="bg-gradient-to-r from-primary-600 to-primary-500 rounded-2xl p-6 text-white">
                <h2 className="text-xl font-display font-bold mb-1">Welcome back, {profile?.full_name?.split(' ')[0] || 'Student'}! 👋</h2>
                <p className="text-blue-100 text-sm">Keep up the great work. You're on track to complete your course on time.</p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { icon: BookOpen, label: 'Enrolled Courses', value: '2', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
                  { icon: TrendingUp, label: 'Progress', value: '65%', color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
                  { icon: Award, label: 'Certificates', value: '0', color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
                  { icon: Clock, label: 'Hours Completed', value: '48', color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
                ].map((stat, i) => (
                  <div key={stat.label} className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
                    <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                      <stat.icon size={20} className={stat.color} />
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white font-display">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">My Courses</h3>
                  <div className="space-y-4">
                    {SAMPLE_ENROLLED.map((course, i) => (
                      <div key={course.id} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <img src={course.image_url} alt={course.title} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 dark:text-white text-sm truncate">{course.title}</p>
                          <p className="text-xs text-gray-500">{course.duration}</p>
                          <div className="mt-1.5 h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                            <div className="h-full bg-primary-500 rounded-full" style={{ width: i === 0 ? '65%' : '20%' }} />
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-primary-600 dark:text-primary-400">{i === 0 ? '65%' : '20%'}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Upcoming Classes</h3>
                  <div className="space-y-3">
                    {[
                      { title: 'Spring Boot - REST APIs', time: 'Today, 6:00 PM', course: 'Full Stack Java' },
                      { title: 'React Hooks Deep Dive', time: 'Tomorrow, 7:00 AM', course: 'MERN Stack' },
                      { title: 'Project Review Session', time: 'Saturday, 10:00 AM', course: 'Full Stack Java' },
                    ].map((cls, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 border border-gray-100 dark:border-gray-700 rounded-xl">
                        <div className="w-9 h-9 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
                          <Calendar size={16} className="text-primary-600 dark:text-primary-400" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white text-sm">{cls.title}</p>
                          <p className="text-xs text-primary-600 dark:text-primary-400">{cls.time}</p>
                          <p className="text-xs text-gray-500">{cls.course}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'courses' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">My Enrolled Courses</h2>
                <Link to="/courses" className="text-sm text-primary-600 dark:text-primary-400 font-medium">Browse More Courses</Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                {SAMPLE_ENROLLED.map((course, i) => (
                  <div key={course.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                    <img src={course.image_url} alt={course.title} className="w-full h-36 object-cover" />
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 text-xs font-medium">{course.category}</span>
                        <span className="text-xs text-gray-500"><Clock size={12} className="inline mr-1" />{course.duration}</span>
                      </div>
                      <h3 className="font-bold text-gray-900 dark:text-white mb-3">{course.title}</h3>
                      <div className="mb-2">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Progress</span>
                          <span>{i === 0 ? '65%' : '20%'}</span>
                        </div>
                        <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div className="h-full bg-primary-500 rounded-full transition-all" style={{ width: i === 0 ? '65%' : '20%' }} />
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <button className="flex-1 py-2 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors">Continue Learning</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl">
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
                <div className="flex items-center gap-5 mb-6 pb-6 border-b border-gray-100 dark:border-gray-700">
                  <div className="w-16 h-16 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-2xl">
                    {initials}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg">{profile?.full_name}</h3>
                    <p className="text-gray-500 text-sm">{user?.email}</p>
                    <span className="inline-block px-2 py-0.5 rounded-md bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-medium capitalize mt-1">
                      {profile?.role}
                    </span>
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    { label: 'Full Name', value: profile?.full_name },
                    { label: 'Email', value: user?.email },
                    { label: 'Phone', value: profile?.phone || 'Not provided' },
                    { label: 'Member Since', value: new Date(profile?.created_at || Date.now()).toLocaleDateString() },
                  ].map(field => (
                    <div key={field.label} className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-700">
                      <span className="text-sm text-gray-500">{field.label}</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{field.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'certificates' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-20">
              <Award size={64} className="mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No Certificates Yet</h3>
              <p className="text-gray-500 mb-6">Complete your courses to earn certificates that validate your skills.</p>
              <button onClick={() => setActiveTab('courses')} className="btn-primary">View My Courses</button>
            </motion.div>
          )}

          {(activeTab === 'batch' || activeTab === 'notifications') && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
              <h2 className="font-bold text-gray-900 dark:text-white mb-4 capitalize">{activeTab.replace('-', ' ')}</h2>
              <div className="space-y-3">
                {activeTab === 'batch' ? (
                  SAMPLE_ENROLLED.map((course, i) => (
                    <div key={course.id} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-2">{course.title}</h4>
                      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <p>Batch: Evening Batch (6:00 PM – 8:00 PM)</p>
                        <p>Trainer: {i === 0 ? 'Rajesh Kumar' : 'Ananya Patel'}</p>
                        <p>Status: <span className="text-green-600 font-medium">Active</span></p>
                      </div>
                    </div>
                  ))
                ) : (
                  [
                    { title: 'Class Reminder', body: 'Spring Boot session starts in 1 hour.', time: '1 hour ago' },
                    { title: 'Assignment Due', body: 'Submit your React project by Friday.', time: '2 days ago' },
                    { title: 'New Material', body: 'New lecture notes uploaded for Module 3.', time: '3 days ago' },
                  ].map((notif, i) => (
                    <div key={i} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl flex gap-3">
                      <Bell size={18} className="text-primary-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white text-sm">{notif.title}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{notif.body}</p>
                        <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
}
