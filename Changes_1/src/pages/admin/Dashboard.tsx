import { useState, useEffect, useMemo, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Users, BookOpen, UserCheck, Bell, LogOut, Menu, X, TrendingUp,
  MessageSquare, Eye, Clock, Sun, Moon, Settings, Download, Search, Filter, Trash2,
  Edit, Plus, Phone, Mail, MapPin, Calendar, ChevronRight, BarChart3, FileText, XCircle,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
  LineChart, Line, AreaChart, Area, Legend,
} from 'recharts';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { supabase } from '../../lib/supabase';
import { COURSES } from '../../lib/data';
import { Enquiry, EnquiryStatus, Student } from '../../lib/types';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: MessageSquare, label: 'Enquiries', id: 'enquiries' },
  { icon: Users, label: 'Students', id: 'students' },
  { icon: BookOpen, label: 'Courses', id: 'courses' },
  { icon: BarChart3, label: 'Reports', id: 'reports' },
  { icon: Settings, label: 'Settings', id: 'settings' },
];

const STATUS_COLORS: Record<EnquiryStatus, string> = {
  new: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  contacted: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  interested: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  joined: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  not_interested: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  closed: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
};

const STATUS_OPTIONS: EnquiryStatus[] = ['new', 'contacted', 'interested', 'joined', 'not_interested', 'closed'];

const CHART_COLORS = ['#2563eb', '#16a34a', '#d97706', '#dc2626', '#7c3aed', '#0891b2', '#db2777', '#65a30d', '#ea580c', '#4f46e5'];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, profile, signOut } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  // Data state
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);

  // Enquiry filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [courseFilter, setCourseFilter] = useState<string>('all');
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  // Student modal
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  useEffect(() => {
    if (!profile) return;
    if (profile.role !== 'admin') {
      toast.error('Access denied. Admin only.');
      navigate('/');
    }
  }, [profile, navigate]);

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false });
    if (error) {
      toast.error('Failed to load enquiries');
    } else {
      setEnquiries(data || []);
    }
    setLoading(false);
  }, []);

  const fetchStudents = useCallback(async () => {
    const { data, error } = await supabase.from('students').select('*').order('created_at', { ascending: false });
    if (error) {
      toast.error('Failed to load students');
    } else {
      setStudents(data || []);
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'enquiries' || activeTab === 'dashboard' || activeTab === 'reports') fetchEnquiries();
    if (activeTab === 'students' || activeTab === 'dashboard' || activeTab === 'reports') fetchStudents();
  }, [activeTab, fetchEnquiries, fetchStudents]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const initials = profile?.full_name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'A';

  // ---- Filtered enquiries ----
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter(e => {
      if (statusFilter !== 'all' && e.status !== statusFilter) return false;
      if (courseFilter !== 'all' && e.course_interested !== courseFilter) return false;
      if (cityFilter !== 'all' && e.city !== cityFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!e.full_name.toLowerCase().includes(q) && !e.email.toLowerCase().includes(q) && !e.mobile.includes(q)) return false;
      }
      return true;
    });
  }, [enquiries, searchQuery, statusFilter, courseFilter, cityFilter]);

  // ---- Dashboard stats ----
  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todayEnquiries = enquiries.filter(e => e.created_at.startsWith(today));
    const totalStudents = students.length;
    const pendingEnquiries = enquiries.filter(e => e.status === 'new' || e.status === 'contacted').length;

    const courseWise: Record<string, number> = {};
    enquiries.forEach(e => {
      if (e.course_interested) courseWise[e.course_interested] = (courseWise[e.course_interested] || 0) + 1;
    });

    const courseChartData = Object.entries(courseWise).map(([name, value]) => ({ name: name.length > 15 ? name.slice(0, 12) + '...' : name, value }));

    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const dateStr = d.toISOString().split('T')[0];
      const count = enquiries.filter(e => e.created_at.startsWith(dateStr)).length;
      return { date: d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' }), enquiries: count };
    });

    const statusDist = STATUS_OPTIONS.map(s => ({ name: s, value: enquiries.filter(e => e.status === s).length }));

    return {
      totalEnquiries: enquiries.length,
      todayEnquiries: todayEnquiries.length,
      totalStudents,
      pendingEnquiries,
      courseChartData,
      last7Days,
      statusDist,
      recentEnquiries: enquiries.slice(0, 5),
      recentStudents: students.slice(0, 5),
    };
  }, [enquiries, students]);

  // ---- Enquiry status update ----
  const updateEnquiryStatus = async (id: string, status: EnquiryStatus) => {
    const timelineEvent = { id: crypto.randomUUID(), action: 'status_change', description: `Status changed to ${status}`, timestamp: new Date().toISOString() };
    const { error } = await supabase
      .from('enquiries')
      .update({ status, updated_at: new Date().toISOString(), timeline: [...(selectedEnquiry?.timeline || []), timelineEvent] })
      .eq('id', id);
    if (error) {
      toast.error('Failed to update status');
      return;
    }
    setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status } : e));
    if (selectedEnquiry?.id === id) setSelectedEnquiry({ ...selectedEnquiry, status });
    toast.success(`Status updated to ${status}`);
  };

  const deleteEnquiry = async (id: string) => {
    if (!confirm('Are you sure you want to delete this enquiry?')) return;
    const { error } = await supabase.from('enquiries').delete().eq('id', id);
    if (error) { toast.error('Failed to delete'); return; }
    setEnquiries(prev => prev.filter(e => e.id !== id));
    setSelectedEnquiry(null);
    toast.success('Enquiry deleted');
  };

  // ---- Export functions ----
  const exportToExcel = (data: Record<string, unknown>[], filename: string) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Data');
    XLSX.writeFile(wb, `${filename}.xlsx`);
    toast.success('Exported to Excel');
  };

  const exportToCSV = (data: Record<string, unknown>[], filename: string) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const csv = XLSX.utils.sheet_to_csv(ws);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${filename}.csv`; a.click();
    URL.revokeObjectURL(url);
    toast.success('Exported to CSV');
  };

  const exportToPDF = (data: Record<string, unknown>[], filename: string) => {
    const printWin = window.open('', '_blank');
    if (!printWin) return;
    const headers = Object.keys(data[0] || {});
    const rows = data.map(row => `<tr>${headers.map(h => `<td style="padding:6px 12px;border:1px solid #ddd;">${row[h] ?? '—'}</td>`).join('')}</tr>`).join('');
    printWin.document.write(`<html><head><title>${filename}</title></head><body><h2>AuraLearns — ${filename}</h2><table style="border-collapse:collapse;font-size:12px;"><thead><tr>${headers.map(h => `<th style="padding:6px 12px;border:1px solid #ddd;background:#2563eb;color:#fff;">${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></body></html>`);
    printWin.document.close();
    printWin.print();
    toast.success('PDF export ready');
  };

  // ---- Student CRUD ----
  const saveStudent = async (student: Partial<Student>) => {
    if (editingStudent) {
      const { error } = await supabase.from('students').update({ ...student, updated_at: new Date().toISOString() }).eq('id', editingStudent.id);
      if (error) { toast.error('Failed to update student'); return; }
      toast.success('Student updated');
    } else {
      const { error } = await supabase.from('students').insert(student);
      if (error) { toast.error('Failed to add student'); return; }
      toast.success('Student added');
    }
    setShowStudentModal(false);
    setEditingStudent(null);
    fetchStudents();
  };

  const deleteStudent = async (id: string) => {
    if (!confirm('Delete this student?')) return;
    const { error } = await supabase.from('students').delete().eq('id', id);
    if (error) { toast.error('Failed to delete'); return; }
    setStudents(prev => prev.filter(s => s.id !== id));
    toast.success('Student deleted');
  };

  const uniqueCities = useMemo(() => [...new Set(enquiries.map(e => e.city).filter(Boolean))] as string[], [enquiries]);
  const uniqueCourses = useMemo(() => [...new Set(enquiries.map(e => e.course_interested).filter(Boolean))] as string[], [enquiries]);

  const inputCls = 'w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-300';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-700 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-5 border-b border-gray-100 dark:border-gray-700">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="AuraLearns" className="w-9 h-9 object-contain" />
            <div>
              <div className="font-display font-bold text-sm text-gray-900 dark:text-white">AURA<span className="text-primary-600">LEARNS</span></div>
              <div className="text-xs text-red-500 font-medium">Admin Panel</div>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {SIDEBAR_ITEMS.map(item => (
            <button key={item.id} onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === item.id ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
              <item.icon size={18} /> {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 dark:border-gray-700 space-y-3">
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-sm shrink-0">{initials}</div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-gray-900 dark:text-white truncate">{profile?.full_name || 'Admin'}</div>
              <div className="text-xs text-red-500 font-medium">Administrator</div>
            </div>
          </div>
          <button onClick={handleSignOut} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-gray-900/95 backdrop-blur border-b border-gray-100 dark:border-gray-700 px-6 h-16 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <h1 className="font-display font-bold text-gray-900 dark:text-white flex-1 capitalize">{activeTab}</h1>
          <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>

        <main className="p-6">
          {/* ===== DASHBOARD OVERVIEW ===== */}
          {activeTab === 'dashboard' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="bg-gradient-to-r from-gray-900 to-primary-900 rounded-2xl p-6 text-white">
                <h2 className="text-xl font-display font-bold mb-1">Welcome back, {profile?.full_name?.split(' ')[0] || 'Admin'}!</h2>
                <p className="text-gray-300 text-sm">Here's what's happening at AuraLearns today.</p>
              </div>

              {/* Stat cards */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { icon: MessageSquare, label: 'Total Enquiries', value: stats.totalEnquiries, sub: `${stats.todayEnquiries} today`, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
                  { icon: Calendar, label: "Today's Enquiries", value: stats.todayEnquiries, sub: 'New submissions', color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
                  { icon: Users, label: 'Students Enrolled', value: stats.totalStudents, sub: 'Active learners', color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20' },
                  { icon: Clock, label: 'Pending Follow-up', value: stats.pendingEnquiries, sub: 'Needs attention', color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20' },
                ].map(stat => (
                  <div key={stat.label} className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
                    <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                      <stat.icon size={20} className={stat.color} />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white font-display">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                    <div className="text-xs text-gray-400 mt-1">{stat.sub}</div>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-5">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Enquiries — Last 7 Days</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={stats.last7Days}>
                      <defs><linearGradient id="enqGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} /><stop offset="95%" stopColor="#2563eb" stopOpacity={0} /></linearGradient></defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                      <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" allowDecimals={false} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', fontSize: '13px' }} />
                      <Area type="monotone" dataKey="enquiries" stroke="#2563eb" strokeWidth={2} fill="url(#enqGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-5">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Enquiry Status Distribution</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie data={stats.statusDist} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, value }) => `${name}: ${value}`}>
                        {stats.statusDist.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '13px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Course-wise + Recent */}
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-5">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Course-wise Enquiries</h3>
                  {stats.courseChartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={stats.courseChartData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis type="number" tick={{ fontSize: 12 }} stroke="#9ca3af" allowDecimals={false} />
                        <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} stroke="#9ca3af" width={100} />
                        <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '13px' }} />
                        <Bar dataKey="value" fill="#2563eb" radius={[0, 6, 6, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : <p className="text-center text-gray-400 py-10">No data yet</p>}
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-5">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Enquiries</h3>
                  <div className="space-y-3">
                    {stats.recentEnquiries.length > 0 ? stats.recentEnquiries.map(e => (
                      <div key={e.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 font-bold text-xs shrink-0">{e.full_name.charAt(0)}</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{e.full_name}</p>
                          <p className="text-xs text-gray-500">{e.course_interested || '—'} · {new Date(e.created_at).toLocaleDateString()}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[e.status]}`}>{e.status}</span>
                      </div>
                    )) : <p className="text-center text-gray-400 py-10">No enquiries yet</p>}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ===== ENQUIRIES MANAGEMENT ===== */}
          {activeTab === 'enquiries' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Enquiry Management</h2>
                <div className="flex items-center gap-2">
                  <button onClick={() => exportToExcel(filteredEnquiries as unknown as Record<string, unknown>[], 'enquiries')} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-sm hover:bg-green-100"><Download size={14} /> Excel</button>
                  <button onClick={() => exportToCSV(filteredEnquiries as unknown as Record<string, unknown>[], 'enquiries')} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm hover:bg-blue-100"><Download size={14} /> CSV</button>
                  <button onClick={() => exportToPDF(filteredEnquiries as unknown as Record<string, unknown>[], 'enquiries')} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm hover:bg-red-100"><FileText size={14} /> PDF</button>
                </div>
              </div>

              {/* Filters */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-4 grid md:grid-cols-4 gap-3">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search name, email, mobile..." className={`${inputCls} pl-9`} />
                </div>
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className={inputCls}>
                  <option value="all">All Status</option>
                  {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <select value={courseFilter} onChange={e => setCourseFilter(e.target.value)} className={inputCls}>
                  <option value="all">All Courses</option>
                  {uniqueCourses.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select value={cityFilter} onChange={e => setCityFilter(e.target.value)} className={inputCls}>
                  <option value="all">All Cities</option>
                  {uniqueCities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {loading ? (
                <div className="flex justify-center py-10"><div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" /></div>
              ) : filteredEnquiries.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700">
                  <MessageSquare size={48} className="mx-auto mb-3 text-gray-300" />
                  <p className="text-gray-500">No enquiries found</p>
                </div>
              ) : (
                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50 dark:bg-gray-800">
                        <tr>
                          {['Name', 'Contact', 'Course', 'City', 'Date', 'Status', 'Actions'].map(h => (
                            <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {filteredEnquiries.map(e => (
                          <tr key={e.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="px-5 py-4 font-medium text-gray-900 dark:text-white">{e.full_name}</td>
                            <td className="px-5 py-4">
                              <div className="text-gray-600 dark:text-gray-400">{e.email}</div>
                              <div className="text-gray-500 text-xs">{e.mobile}</div>
                            </td>
                            <td className="px-5 py-4 text-gray-600 dark:text-gray-400">{e.course_interested || '—'}</td>
                            <td className="px-5 py-4 text-gray-600 dark:text-gray-400">{e.city || '—'}</td>
                            <td className="px-5 py-4 text-gray-500">{new Date(e.created_at).toLocaleDateString()}</td>
                            <td className="px-5 py-4">
                              <select value={e.status} onChange={ev => updateEnquiryStatus(e.id, ev.target.value as EnquiryStatus)} className={`px-2.5 py-1 rounded-full text-xs font-medium border-0 cursor-pointer ${STATUS_COLORS[e.status]}`}>
                                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                              </select>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-1">
                                <button onClick={() => setSelectedEnquiry(e)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600" title="View"><Eye size={15} /></button>
                                <button onClick={() => deleteEnquiry(e.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600" title="Delete"><Trash2 size={15} /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* ===== STUDENTS MANAGEMENT ===== */}
          {activeTab === 'students' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Student Management</h2>
                <div className="flex items-center gap-2">
                  <button onClick={() => exportToExcel(students as unknown as Record<string, unknown>[], 'students')} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-600 text-sm hover:bg-green-100"><Download size={14} /> Excel</button>
                  <button onClick={() => exportToCSV(students as unknown as Record<string, unknown>[], 'students')} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 text-sm hover:bg-blue-100"><Download size={14} /> CSV</button>
                  <button onClick={() => { setEditingStudent(null); setShowStudentModal(true); }} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-primary-600 text-white text-sm hover:bg-primary-700"><Plus size={14} /> Add Student</button>
                </div>
              </div>

              {students.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700">
                  <Users size={48} className="mx-auto mb-3 text-gray-300" />
                  <p className="text-gray-500 mb-4">No students yet</p>
                  <button onClick={() => { setEditingStudent(null); setShowStudentModal(true); }} className="btn-primary text-sm">Add First Student</button>
                </div>
              ) : (
                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50 dark:bg-gray-800">
                        <tr>
                          {['Student ID', 'Name', 'Contact', 'Course', 'Fee', 'Paid', 'Balance', 'Status', 'Actions'].map(h => (
                            <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {students.map(s => (
                          <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="px-5 py-4 font-mono text-xs text-primary-600">{s.student_id}</td>
                            <td className="px-5 py-4 font-medium text-gray-900 dark:text-white">{s.full_name}</td>
                            <td className="px-5 py-4">
                              <div className="text-gray-600 dark:text-gray-400 text-xs">{s.email}</div>
                              <div className="text-gray-500 text-xs">{s.phone}</div>
                            </td>
                            <td className="px-5 py-4 text-gray-600 dark:text-gray-400">{s.course_name || '—'}</td>
                            <td className="px-5 py-4 text-gray-600 dark:text-gray-400">₹{s.fee.toLocaleString()}</td>
                            <td className="px-5 py-4 text-green-600">₹{s.fee_paid.toLocaleString()}</td>
                            <td className="px-5 py-4 text-red-600">₹{s.balance.toLocaleString()}</td>
                            <td className="px-5 py-4">
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${s.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : s.status === 'completed' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-gray-100 text-gray-700'}`}>{s.status}</span>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-1">
                                <button onClick={() => { setEditingStudent(s); setShowStudentModal(true); }} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600" title="Edit"><Edit size={15} /></button>
                                <button onClick={() => deleteStudent(s.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600" title="Delete"><Trash2 size={15} /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* ===== COURSES MANAGEMENT ===== */}
          {activeTab === 'courses' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Course Management</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {COURSES.map(course => (
                  <div key={course.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                    <img src={course.image_url} alt={course.title} className="w-full h-32 object-cover" />
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{course.title}</h3>
                      <p className="text-xs text-gray-500 mb-2">{course.duration} · {course.level}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-primary-600">{course.fee_display}</span>
                        <span className="px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Active</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ===== REPORTS ===== */}
          {activeTab === 'reports' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Reports & Analytics</h2>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Enquiries', value: stats.totalEnquiries, icon: MessageSquare },
                  { label: 'Total Students', value: stats.totalStudents, icon: Users },
                  { label: 'Joined', value: enquiries.filter(e => e.status === 'joined').length, icon: UserCheck },
                  { label: 'Conversion Rate', value: enquiries.length > 0 ? `${Math.round((enquiries.filter(e => e.status === 'joined').length / enquiries.length) * 100)}%` : '0%', icon: TrendingUp },
                ].map(r => (
                  <div key={r.label} className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
                    <r.icon size={20} className="text-primary-500 mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{r.value}</div>
                    <div className="text-sm text-gray-500">{r.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-5">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Monthly Enquiry Trend</h3>
                  <ResponsiveContainer width="100%" height={280}>
                    <LineChart data={stats.last7Days}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                      <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" allowDecimals={false} />
                      <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '13px' }} />
                      <Line type="monotone" dataKey="enquiries" stroke="#2563eb" strokeWidth={2} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-5">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Course Performance</h3>
                  {stats.courseChartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={280}>
                      <BarChart data={stats.courseChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#9ca3af" angle={-20} textAnchor="end" height={60} />
                        <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" allowDecimals={false} />
                        <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '13px' }} />
                        <Bar dataKey="value" fill="#16a34a" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : <p className="text-center text-gray-400 py-10">No data yet</p>}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button onClick={() => exportToExcel(enquiries as unknown as Record<string, unknown>[], 'enquiry_report')} className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-600 text-sm hover:bg-green-100"><Download size={14} /> Export Enquiries (Excel)</button>
                <button onClick={() => exportToCSV(students as unknown as Record<string, unknown>[], 'student_report')} className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 text-sm hover:bg-blue-100"><Download size={14} /> Export Students (CSV)</button>
                <button onClick={() => exportToPDF(enquiries as unknown as Record<string, unknown>[], 'enquiry_report')} className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 text-sm hover:bg-red-100"><FileText size={14} /> Export PDF</button>
              </div>
            </motion.div>
          )}

          {/* ===== SETTINGS ===== */}
          {activeTab === 'settings' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Settings</h2>
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Theme</p>
                    <p className="text-sm text-gray-500">Toggle between light and dark mode</p>
                  </div>
                  <button onClick={toggleTheme} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">{isDark ? <Sun size={18} /> : <Moon size={18} />}</button>
                </div>
                <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Admin Account</p>
                  <p className="text-sm text-gray-500">{profile?.email}</p>
                  <p className="text-sm text-gray-500">{profile?.full_name}</p>
                </div>
                <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Database</p>
                  <p className="text-sm text-gray-500">Connected to Supabase PostgreSQL</p>
                  <p className="text-sm text-gray-500">Tables: profiles, enquiries, students, batches, payments, attendance, certificates, activity_logs</p>
                </div>
              </div>
            </motion.div>
          )}
        </main>
      </div>

      {/* ===== ENQUIRY DETAIL DRAWER ===== */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/40" onClick={() => setSelectedEnquiry(null)} />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="w-full max-w-md bg-white dark:bg-gray-900 h-full overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 dark:text-white">Enquiry Details</h3>
              <button onClick={() => setSelectedEnquiry(null)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">{selectedEnquiry.full_name}</h4>
                <span className={`inline-block mt-1 px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[selectedEnquiry.status]}`}>{selectedEnquiry.status}</span>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  { icon: Mail, label: 'Email', value: selectedEnquiry.email },
                  { icon: Phone, label: 'Mobile', value: selectedEnquiry.mobile },
                  { icon: Phone, label: 'WhatsApp', value: selectedEnquiry.whatsapp || '—' },
                  { icon: BookOpen, label: 'Course', value: selectedEnquiry.course_interested || '—' },
                  { icon: MapPin, label: 'City', value: `${selectedEnquiry.city || '—'}, ${selectedEnquiry.state || '—'}` },
                  { icon: Calendar, label: 'Date', value: new Date(selectedEnquiry.created_at).toLocaleString() },
                ].map(f => (
                  <div key={f.label} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <f.icon size={16} className="text-primary-500 shrink-0" />
                    <div><span className="text-gray-500 text-xs block">{f.label}</span><span className="text-gray-900 dark:text-white font-medium">{f.value}</span></div>
                  </div>
                ))}
              </div>
              {selectedEnquiry.college && <div className="text-sm"><span className="text-gray-500">College: </span><span className="text-gray-900 dark:text-white">{selectedEnquiry.college}</span></div>}
              {selectedEnquiry.qualification && <div className="text-sm"><span className="text-gray-500">Qualification: </span><span className="text-gray-900 dark:text-white">{selectedEnquiry.qualification}</span></div>}
              {selectedEnquiry.current_year && <div className="text-sm"><span className="text-gray-500">Year: </span><span className="text-gray-900 dark:text-white">{selectedEnquiry.current_year}</span></div>}
              {selectedEnquiry.preferred_mode && <div className="text-sm"><span className="text-gray-500">Mode: </span><span className="text-gray-900 dark:text-white">{selectedEnquiry.preferred_mode}</span></div>}
              {selectedEnquiry.preferred_batch_timing && <div className="text-sm"><span className="text-gray-500">Batch: </span><span className="text-gray-900 dark:text-white">{selectedEnquiry.preferred_batch_timing}</span></div>}
              {selectedEnquiry.message && <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300">{selectedEnquiry.message}</div>}

              {/* Status changer */}
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Change Status</p>
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map(s => (
                    <button key={s} onClick={() => updateEnquiryStatus(selectedEnquiry.id, s)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${selectedEnquiry.status === s ? STATUS_COLORS[s] + ' ring-2 ring-offset-1 ring-primary-300' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200'}`}>{s}</button>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              {selectedEnquiry.timeline && selectedEnquiry.timeline.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Timeline</p>
                  <div className="space-y-2">
                    {selectedEnquiry.timeline.map(t => (
                      <div key={t.id} className="flex gap-3 text-sm">
                        <div className="w-2 h-2 rounded-full bg-primary-500 mt-1.5 shrink-0" />
                        <div><p className="text-gray-900 dark:text-white">{t.description}</p><p className="text-xs text-gray-400">{new Date(t.timestamp).toLocaleString()}</p></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button onClick={() => deleteEnquiry(selectedEnquiry.id)} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 text-sm hover:bg-red-100"><Trash2 size={14} /> Delete Enquiry</button>
            </div>
          </motion.div>
        </div>
      )}

      {/* ===== STUDENT ADD/EDIT MODAL ===== */}
      {showStudentModal && <StudentModal student={editingStudent} onClose={() => { setShowStudentModal(false); setEditingStudent(null); }} onSave={saveStudent} />}
    </div>
  );
}

// ---- Student Add/Edit Modal ----
function StudentModal({ student, onClose, onSave }: { student: Student | null; onClose: () => void; onSave: (s: Partial<Student>) => void; }) {
  const [form, setForm] = useState({
    full_name: student?.full_name || '',
    email: student?.email || '',
    phone: student?.phone || '',
    course_name: student?.course_name || '',
    trainer_name: student?.trainer_name || '',
    joining_date: student?.joining_date || '',
    fee: student?.fee || 0,
    fee_paid: student?.fee_paid || 0,
    status: student?.status || 'active',
    college: student?.college || '',
    qualification: student?.qualification || '',
    address: student?.address || '',
  });

  const set = (k: string, v: string | number) => setForm(prev => ({ ...prev, [k]: v }));
  const inputCls = 'w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-300';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" onClick={onClose}>
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
          <h3 className="font-bold text-gray-900 dark:text-white">{student ? 'Edit Student' : 'Add Student'}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"><X size={18} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-3">
            <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name *</label><input value={form.full_name} onChange={e => set('full_name', e.target.value)} className={inputCls} /></div>
            <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone *</label><input value={form.phone} onChange={e => set('phone', e.target.value)} className={inputCls} /></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email *</label><input value={form.email} onChange={e => set('email', e.target.value)} className={inputCls} /></div>
          <div className="grid md:grid-cols-2 gap-3">
            <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Course</label>
              <select value={form.course_name} onChange={e => set('course_name', e.target.value)} className={inputCls}>
                <option value="">Select course</option>
                {COURSES.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
              </select>
            </div>
            <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Trainer</label><input value={form.trainer_name} onChange={e => set('trainer_name', e.target.value)} className={inputCls} /></div>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Joining Date</label><input type="date" value={form.joining_date} onChange={e => set('joining_date', e.target.value)} className={inputCls} /></div>
            <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
              <select value={form.status} onChange={e => set('status', e.target.value)} className={inputCls}>
                <option value="active">Active</option><option value="completed">Completed</option><option value="dropped">Dropped</option><option value="paused">Paused</option>
              </select>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Fee (₹)</label><input type="number" value={form.fee} onChange={e => set('fee', Number(e.target.value))} className={inputCls} /></div>
            <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Fee Paid (₹)</label><input type="number" value={form.fee_paid} onChange={e => set('fee_paid', Number(e.target.value))} className={inputCls} /></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">College</label><input value={form.college} onChange={e => set('college', e.target.value)} className={inputCls} /></div>
          <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Address</label><textarea value={form.address} onChange={e => set('address', e.target.value)} rows={2} className={`${inputCls} resize-none`} /></div>
          <div className="flex gap-3 pt-2">
            <button onClick={onClose} className="flex-1 px-4 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm hover:bg-gray-200">Cancel</button>
            <button onClick={() => { if (!form.full_name || !form.email || !form.phone) { toast.error('Name, email, and phone are required'); return; } onSave(form); }} className="flex-1 px-4 py-2.5 rounded-lg bg-primary-600 text-white text-sm hover:bg-primary-700">{student ? 'Update' : 'Add'} Student</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}