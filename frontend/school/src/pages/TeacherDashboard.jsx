import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { LogOut, Users, Calendar, FileText, CheckCircle2, XCircle } from 'lucide-react';

export default function TeacherDashboard() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({
    totalStudents: 0,
    todayAttendance: 0,
    pendingMarks: 0
  });
  const [recentAttendance, setRecentAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Get today's date in YYYY-MM-DD format
      const today = new Date().toISOString().split('T')[0];

      // Fetch students
      const studentsRes = await axios.get('/api/students');
      const totalStudents = studentsRes.data.length;

      // Fetch today's attendance (with student details included)
      const attendanceRes = await axios.get(`/api/attendance?date=${today}`);
      const attendance = attendanceRes.data;
      
      // Count present students
      const presentCount = attendance.filter(a => a.status === 'present').length;

      // For pending marks – you can implement a proper endpoint later
      const pendingMarks = 0;

      setStats({
        totalStudents,
        todayAttendance: presentCount,
        pendingMarks
      });
      setRecentAttendance(attendance);
      setError('');
    } catch (err) {
      console.error('Failed to fetch dashboard data', err);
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
      {/* Animated background elements */}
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
                <span className="text-white font-bold text-lg">👨‍🏫</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  Teacher Dashboard
                </h1>
                <p className="text-xs text-teal-200/60">School Management System</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-teal-100 font-medium text-sm">{user?.name}</p>
                <p className="text-teal-200/70 text-xs">Instructor</p>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {[
              { icon: Users, label: 'My Students', value: stats.totalStudents, color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-500/10' },
              { icon: Calendar, label: 'Today\'s Attendance', value: stats.todayAttendance, color: 'from-emerald-500 to-teal-500', bgColor: 'bg-emerald-500/10' },
              { icon: FileText, label: 'Pending Marks', value: stats.pendingMarks, color: 'from-amber-500 to-orange-500', bgColor: 'bg-amber-500/10' }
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: '📋', label: 'Mark Attendance', description: 'Record today\'s attendance', link: '/teacher/attendance' },
                { icon: '📝', label: 'Enter Marks', description: 'Add or update exam marks', link: '/teacher/marks' }
              ].map((action, idx) => (
                <Link
                  key={idx}
                  to={action.link}
                  className="group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative bg-slate-800/40 border border-teal-500/20 group-hover:border-teal-400/40 hover:bg-slate-800/60 rounded-xl p-6 transition-all duration-300 backdrop-blur-sm">
                    <div className="flex items-center gap-4">
                      <span className="text-4xl">{action.icon}</span>
                      <div>
                        <h3 className="text-lg font-semibold text-teal-100">{action.label}</h3>
                        <p className="text-sm text-teal-200/60">{action.description}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Attendance */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
            <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-teal-500/5 rounded-full -mr-20 -mt-20"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-teal-400" />
                    <h2 className="text-lg font-semibold text-white">Today's Attendance</h2>
                  </div>
                  <span className="text-xs text-teal-200/60 bg-teal-500/10 px-3 py-1.5 rounded-full border border-teal-500/20">
                    {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                </div>

                {recentAttendance.length > 0 ? (
                  <div className="space-y-2">
                    {recentAttendance.map((record) => (
                      <div key={record.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors duration-200 group/item">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            record.status === 'present' 
                              ? 'bg-emerald-500/20 border border-emerald-400/40' 
                              : 'bg-red-500/20 border border-red-400/40'
                          }`}>
                            {record.status === 'present' ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-400" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-white truncate">{record.Student?.name || 'Student'}</p>
                            <p className="text-xs text-teal-200/60 capitalize">{record.status}</p>
                          </div>
                        </div>
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${
                          record.status === 'present'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                            : 'bg-red-500/20 text-red-300 border border-red-400/30'
                        }`}>
                          {record.status === 'present' ? '✓' : '✗'}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-teal-200/60 text-sm">No attendance records for today</p>
                  </div>
                )}

                <Link to="/teacher/attendance" className="mt-4 inline-flex items-center gap-2 text-teal-300 hover:text-teal-200 text-sm font-medium transition-colors">
                  View full attendance report
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Additional Quick Links */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-white mb-4">Quick Links</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Calendar, label: 'Attendance', link: '/teacher/attendance', color: 'from-blue-500 to-cyan-500' },
                { icon: FileText, label: 'Marks', link: '/teacher/marks', color: 'from-emerald-500 to-teal-500' }
              ].map((link, idx) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={idx}
                    to={link.link}
                    className="group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className={`relative bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-teal-500/20 group-hover:border-teal-400/40 rounded-xl p-5 text-center transition-all duration-300 backdrop-blur-xl`}>
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${link.color} flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-white">{link.label}</span>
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