import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  LogOut,
  Users,
  BookOpen,
  TrendingUp,   // ✅ Make sure this is imported
  DollarSign,
  Calendar
} from 'lucide-react';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    pendingFees: 0,
    todayAttendance: 0
  });
  const [recentStudents, setRecentStudents] = useState([]);
  const [recentFees, setRecentFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const today = new Date().toISOString().split('T')[0];

      // Fetch all students
      const studentsRes = await axios.get('/api/students');
      const totalStudents = studentsRes.data.length;
      const recentStudents = studentsRes.data.slice(-5).reverse();

      // Fetch teachers – this endpoint may not exist yet; if it fails, totalTeachers stays 0
      let totalTeachers = 0;
      try {
        const teachersRes = await axios.get('/api/users?role=teacher');
        totalTeachers = teachersRes.data.length;
      } catch (err) {
        console.warn('Teacher count endpoint not available – set to 0');
      }

      // Fetch pending fees
      const feesRes = await axios.get('/api/fees?status=pending');
      const pendingFees = feesRes.data.length;
      const recentFees = feesRes.data.slice(-5).reverse();

      // Fetch today's attendance
      const attendanceRes = await axios.get(`/api/attendance?date=${today}`);
      const presentCount = attendanceRes.data.filter(a => a.status === 'present').length;

      setStats({
        totalStudents,
        totalTeachers,
        pendingFees,
        todayAttendance: presentCount
      });
      setRecentStudents(recentStudents);
      setRecentFees(recentFees);
      setError('');
    } catch (err) {
      console.error('Failed to fetch admin dashboard data', err);
      setError('Failed to load dashboard data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-900 flex items-center justify-center">
        <div className="text-xl text-white">Loading dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-900 flex items-center justify-center">
        <div className="bg-red-500/20 border border-red-400/30 text-red-200 px-6 py-4 rounded-xl max-w-md text-center">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated background elements – same as before */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 -right-40 w-80 h-80 bg-teal-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-pulse"></div>
        <div className="absolute bottom-0 -left-40 w-80 h-80 bg-emerald-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-cyan-400 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navbar */}
        <nav className="border-b border-teal-500/20 backdrop-blur-xl bg-slate-900/40">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">📚</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  Admin Dashboard
                </h1>
                <p className="text-xs text-teal-200/60">School Management System</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-teal-100 font-medium text-sm">{user?.name}</p>
                <p className="text-teal-200/70 text-xs">Administrator</p>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-400/30 text-red-200 hover:border-red-400/60 hover:bg-red-500/30 transition-all duration-300"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { icon: Users, label: 'Total Students', value: stats.totalStudents, color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-500/10' },
              { icon: BookOpen, label: 'Teachers', value: stats.totalTeachers, color: 'from-emerald-500 to-teal-500', bgColor: 'bg-emerald-500/10' },
              { icon: DollarSign, label: 'Pending Fees', value: stats.pendingFees, color: 'from-amber-500 to-orange-500', bgColor: 'bg-amber-500/10' },
              { icon: Calendar, label: 'Today\'s Attendance', value: stats.todayAttendance, color: 'from-purple-500 to-pink-500', bgColor: 'bg-purple-500/10' }
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/10 group-hover:to-cyan-500/10 rounded-2xl blur-xl transition-all duration-500"></div>
                  <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl">
                    <div className="flex items-center gap-4">
                      <div className={`p-3.5 rounded-xl ${stat.bgColor} border border-teal-500/30`}>
                        <Icon className={`w-6 h-6 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-teal-200/70 text-xs font-medium uppercase tracking-wide">{stat.label}</p>
                        <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                      </div>
                    </div>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: '➕', label: 'Add Student', link: '/students' },
                { icon: '📋', label: 'Mark Attendance', link: '/attendance' },
                { icon: '📝', label: 'Enter Marks', link: '/marks' },
                { icon: '💰', label: 'Manage Fees', link: '/fees' }
              ].map((action, idx) => (
                <Link
                  key={idx}
                  to={action.link}
                  className="group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative bg-slate-800/40 border border-teal-500/20 group-hover:border-teal-400/40 hover:bg-slate-800/60 rounded-xl p-4 text-center transition-all duration-300 backdrop-blur-sm">
                    <span className="text-2xl block mb-2">{action.icon}</span>
                    <span className="text-sm font-medium text-teal-100">{action.label}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Data */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Recent Students */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
              <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-5">
                    <Users className="w-5 h-5 text-teal-400" />
                    <h2 className="text-lg font-semibold text-white">Recent Students</h2>
                  </div>
                  {recentStudents.length > 0 ? (
                    <div className="space-y-3">
                      {recentStudents.map((student) => (
                        <div key={student.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors duration-200">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                              <span className="text-white text-xs font-bold">{student.name.charAt(0)}</span>
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-white truncate">{student.name}</p>
                              <p className="text-xs text-teal-200/60">Class {student.class}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-teal-200/60 text-sm">No recent students</p>
                  )}
                  <Link to="/students" className="mt-4 inline-flex items-center gap-2 text-teal-300 hover:text-teal-200 text-sm font-medium transition-colors">
                    View all students
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Pending Fees */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 to-red-500/0 group-hover:from-orange-500/5 group-hover:to-red-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
              <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-5">
                    <DollarSign className="w-5 h-5 text-amber-400" />
                    <h2 className="text-lg font-semibold text-white">Pending Fees</h2>
                  </div>
                  {recentFees.length > 0 ? (
                    <div className="space-y-3">
                      {recentFees.map((fee) => (
                        <div key={fee.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors duration-200">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                              <span className="text-white text-xs font-bold">💰</span>
                            </div>
                            <p className="text-sm font-medium text-white truncate">{fee.Student?.name || 'Student'}</p>
                          </div>
                          <span className="text-sm font-semibold text-amber-300 flex-shrink-0">${fee.amount}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-teal-200/60 text-sm">No pending fees</p>
                  )}
                  <Link to="/fees" className="mt-4 inline-flex items-center gap-2 text-teal-300 hover:text-teal-200 text-sm font-medium transition-colors">
                    Manage fees
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Management Sections */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Management Sections</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Users, label: 'Students', link: '/students', color: 'from-blue-500 to-cyan-500' },
                { icon: Calendar, label: 'Attendance', link: '/attendance', color: 'from-emerald-500 to-teal-500' },
                { icon: TrendingUp, label: 'Marks', link: '/marks', color: 'from-amber-500 to-orange-500' },  // ✅ TrendingUp used here
                { icon: DollarSign, label: 'Fees', link: '/fees', color: 'from-purple-500 to-pink-500' }
              ].map((section, idx) => {
                const Icon = section.icon;
                return (
                  <Link
                    key={idx}
                    to={section.link}
                    className="group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className={`relative bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-teal-500/20 group-hover:border-teal-400/40 rounded-xl p-6 text-center transition-all duration-300 backdrop-blur-xl`}>
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${section.color} flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-white">{section.label}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Floating animation keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) translateX(0px);
            opacity: 0.4;
          }
          50% { 
            transform: translateY(-30px) translateX(10px);
            opacity: 0.8;
          }
        }
      `}</style>
    </div>
  );
}