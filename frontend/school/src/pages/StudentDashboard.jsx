import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { LogOut, BarChart3, BookOpen, DollarSign, CheckCircle2, XCircle, TrendingUp } from 'lucide-react';

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    attendancePercentage: 92,
    averageMarks: 85.5,
    pendingFees: 2400
  });
  const [recentAttendance, setRecentAttendance] = useState([
    { id: 1, date: '2024-03-05', status: 'present' },
    { id: 2, date: '2024-03-04', status: 'present' },
    { id: 3, date: '2024-03-03', status: 'absent' },
    { id: 4, date: '2024-03-02', status: 'present' },
    { id: 5, date: '2024-03-01', status: 'present' }
  ]);
  const [recentMarks, setRecentMarks] = useState([
    { id: 1, subject: 'Mathematics', exam: 'Mid-term', marksObtained: 88, totalMarks: 100 },
    { id: 2, subject: 'English', exam: 'Mid-term', marksObtained: 92, totalMarks: 100 },
    { id: 3, subject: 'Science', exam: 'Quiz', marksObtained: 79, totalMarks: 100 },
    { id: 4, subject: 'History', exam: 'Mid-term', marksObtained: 85, totalMarks: 100 },
    { id: 5, subject: 'Physics', exam: 'Lab Test', marksObtained: 82, totalMarks: 100 }
  ]);
  const [feeSummary, setFeeSummary] = useState({ paid: 5600, pending: 2400 });

  useEffect(() => {
    setLoading(false);
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-900 flex items-center justify-center">
        <div className="text-xl text-white">Loading your dashboard...</div>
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
        <nav className="border-b border-teal-500/20 backdrop-blur-xl bg-slate-900/40 sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">🎓</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  Student Portal
                </h1>
                <p className="text-xs text-teal-200/60">School Management System</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-teal-100 font-medium text-sm">{user?.name || 'Student'}</p>
                <p className="text-teal-200/70 text-xs">Class 10A</p>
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
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-400/50 rounded-xl flex items-start gap-3 backdrop-blur-sm animate-in fade-in">
              <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-red-200 text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Welcome Card */}
          <div className="mb-8 group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 group-hover:from-teal-500/30 group-hover:to-cyan-500/30 rounded-3xl blur-2xl transition-all duration-500"></div>
            <div className="relative bg-gradient-to-r from-slate-800/80 via-teal-900/50 to-slate-900/80 border border-teal-400/30 rounded-3xl p-8 backdrop-blur-xl overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-teal-500/10 rounded-full -mr-20 -mt-20"></div>
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <h2 className="text-4xl font-bold text-white mb-2">
                    Welcome back, {user?.name || 'Student'}! 👋
                  </h2>
                  <p className="text-teal-200/80">Here's your academic summary for today</p>
                </div>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-400/20 to-cyan-400/20 border border-teal-400/30 flex items-center justify-center text-4xl">
                  📚
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {[
              { icon: BarChart3, label: 'Attendance', value: `${stats.attendancePercentage}%`, color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-500/10' },
              { icon: TrendingUp, label: 'Average Marks', value: `${stats.averageMarks}%`, color: 'from-emerald-500 to-teal-500', bgColor: 'bg-emerald-500/10' },
              { icon: DollarSign, label: 'Pending Fees', value: `$${stats.pendingFees}`, color: 'from-amber-500 to-orange-500', bgColor: 'bg-amber-500/10' }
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: '📋', label: 'My Attendance', description: 'View attendance history', link: '/student/attendance' },
                { icon: '📝', label: 'My Marks', description: 'Check exam results', link: '/student/marks' },
                { icon: '💰', label: 'My Fees', description: 'Pay fees and view status', link: '/student/fees' }
              ].map((action, idx) => (
                <Link
                  key={idx}
                  to={action.link}
                  className="group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative bg-slate-800/40 border border-teal-500/20 group-hover:border-teal-400/40 hover:bg-slate-800/60 rounded-xl p-5 transition-all duration-300 backdrop-blur-sm">
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">{action.icon}</span>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-teal-100">{action.label}</h3>
                        <p className="text-xs text-teal-200/60">{action.description}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Data */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Recent Attendance */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
              <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/30">
                      <BarChart3 className="w-5 h-5 text-blue-400" />
                    </div>
                    <h2 className="text-lg font-semibold text-white">Recent Attendance</h2>
                  </div>
                  {recentAttendance.length > 0 ? (
                    <div className="space-y-2">
                      {recentAttendance.map((record) => (
                        <div key={record.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors duration-200">
                          <div className="flex items-center gap-3 flex-1">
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
                              <p className="text-sm text-teal-100">{new Date(record.date).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 capitalize ${
                            record.status === 'present'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                              : 'bg-red-500/20 text-red-300 border border-red-400/30'
                          }`}>
                            {record.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-teal-200/60 text-sm">No attendance records found</p>
                  )}
                  <Link to="/student/attendance" className="mt-4 inline-flex items-center gap-2 text-teal-300 hover:text-teal-200 text-sm font-medium transition-colors">
                    View all attendance
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Recent Marks */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/5 group-hover:to-teal-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
              <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/30">
                      <BookOpen className="w-5 h-5 text-emerald-400" />
                    </div>
                    <h2 className="text-lg font-semibold text-white">Recent Marks</h2>
                  </div>
                  {recentMarks.length > 0 ? (
                    <div className="space-y-2">
                      {recentMarks.map((mark) => {
                        const percentage = (mark.marksObtained / mark.totalMarks) * 100;
                        return (
                          <div key={mark.id} className="p-3 rounded-lg hover:bg-white/5 transition-colors duration-200">
                            <div className="flex items-center justify-between mb-2">
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-teal-100 truncate">{mark.subject}</p>
                                <p className="text-xs text-teal-200/60">{mark.exam}</p>
                              </div>
                              <span className="text-sm font-semibold text-amber-300 flex-shrink-0">{mark.marksObtained}/{mark.totalMarks}</span>
                            </div>
                            <div className="w-full h-2 bg-slate-700/50 rounded-full overflow-hidden border border-teal-500/20">
                              <div 
                                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-teal-200/60 text-sm">No marks found</p>
                  )}
                  <Link to="/student/marks" className="mt-4 inline-flex items-center gap-2 text-teal-300 hover:text-teal-200 text-sm font-medium transition-colors">
                    View all marks
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Fee Summary */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 to-orange-500/0 group-hover:from-amber-500/5 group-hover:to-orange-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
            <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/5 rounded-full -mr-20 -mt-20"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-amber-500/10 rounded-lg border border-amber-500/30">
                    <DollarSign className="w-5 h-5 text-amber-400" />
                  </div>
                  <h2 className="text-lg font-semibold text-white">Fee Summary</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-400/30 rounded-xl p-4 text-center">
                    <p className="text-xs text-emerald-200/70 uppercase tracking-wide mb-2">Fees Paid</p>
                    <p className="text-3xl font-bold text-emerald-300">${feeSummary.paid}</p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-400/30 rounded-xl p-4 text-center">
                    <p className="text-xs text-amber-200/70 uppercase tracking-wide mb-2">Pending</p>
                    <p className="text-3xl font-bold text-amber-300">${feeSummary.pending}</p>
                  </div>
                </div>
                <Link to="/student/fees" className="mt-4 inline-flex items-center gap-2 text-teal-300 hover:text-teal-200 text-sm font-medium transition-colors">
                  Manage fees
                  <span>→</span>
                </Link>
              </div>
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