import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Calendar, CheckCircle2, XCircle, TrendingUp, AlertCircle, Download } from 'lucide-react';

export default function MyAttendance() {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState([
    { id: 1, studentId: user?.studentId || 1, date: '2024-03-05', status: 'present' },
    { id: 2, studentId: user?.studentId || 1, date: '2024-03-04', status: 'present' },
    { id: 3, studentId: user?.studentId || 1, date: '2024-03-03', status: 'absent' },
    { id: 4, studentId: user?.studentId || 1, date: '2024-03-02', status: 'present' },
    { id: 5, studentId: user?.studentId || 1, date: '2024-03-01', status: 'present' },
    { id: 6, studentId: user?.studentId || 1, date: '2024-02-29', status: 'present' },
    { id: 7, studentId: user?.studentId || 1, date: '2024-02-28', status: 'absent' },
    { id: 8, studentId: user?.studentId || 1, date: '2024-02-27', status: 'present' },
    { id: 9, studentId: user?.studentId || 1, date: '2024-02-26', status: 'present' },
    { id: 10, studentId: user?.studentId || 1, date: '2024-02-25', status: 'present' },
  ]);
  const [loading, setLoading] = useState(false);
  const [filterMonth, setFilterMonth] = useState(new Date().toISOString().split('T')[0].slice(0, 7));

  useEffect(() => {
    // Simulate data loading
    setLoading(false);
  }, []);

  const filteredAttendance = attendance
    .filter(a => a.studentId === (user?.studentId || 1))
    .filter(a => a.date.startsWith(filterMonth))
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const totalDays = filteredAttendance.length;
  const presentDays = filteredAttendance.filter(a => a.status === 'present').length;
  const absentDays = filteredAttendance.filter(a => a.status === 'absent').length;
  const attendancePercentage = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

  const allAttendance = attendance.filter(a => a.studentId === (user?.studentId || 1));
  const allPresentDays = allAttendance.filter(a => a.status === 'present').length;
  const allAbsentDays = allAttendance.filter(a => a.status === 'absent').length;
  const overallPercentage = allAttendance.length > 0 ? Math.round((allPresentDays / allAttendance.length) * 100) : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-900 flex items-center justify-center">
        <div className="text-xl text-white">Loading your attendance...</div>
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
        {/* Header */}
        <div className="border-b border-teal-500/20 backdrop-blur-xl bg-slate-900/40">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-teal-500/10 rounded-lg border border-teal-500/30">
                  <Calendar className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                    My Attendance
                  </h1>
                  <p className="text-teal-200/60 text-sm">Track your presence records</p>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm bg-gradient-to-r from-teal-500/20 to-cyan-500/20 border border-teal-400/30 text-teal-200 hover:border-teal-400/60 hover:bg-teal-500/30 transition-all duration-300">
                <Download className="w-4 h-4" />
                Download Report
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          {allAttendance.length === 0 ? (
            <div className="text-center py-16">
              <Calendar className="w-16 h-16 text-teal-500/30 mx-auto mb-4" />
              <p className="text-teal-200/60 text-lg">No attendance records found</p>
            </div>
          ) : (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Overall Attendance */}
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/10 group-hover:to-cyan-500/10 rounded-2xl blur-xl transition-all duration-500"></div>
                  <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-teal-200/70 text-xs font-medium uppercase tracking-wide">Overall</p>
                      <TrendingUp className="w-5 h-5 text-teal-400" />
                    </div>
                    <p className="text-3xl font-bold text-white mb-2">{overallPercentage}%</p>
                    <div className="w-full h-2 bg-slate-700/50 rounded-full overflow-hidden border border-teal-500/20">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
                        style={{ width: `${overallPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Present Days */}
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/10 group-hover:to-teal-500/10 rounded-2xl blur-xl transition-all duration-500"></div>
                  <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-teal-200/70 text-xs font-medium uppercase tracking-wide">Present</p>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    </div>
                    <p className="text-3xl font-bold text-emerald-300">{allPresentDays}</p>
                    <p className="text-teal-200/60 text-xs mt-2">out of {allAttendance.length} days</p>
                  </div>
                </div>

                {/* Absent Days */}
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-orange-500/0 group-hover:from-red-500/10 group-hover:to-orange-500/10 rounded-2xl blur-xl transition-all duration-500"></div>
                  <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-teal-200/70 text-xs font-medium uppercase tracking-wide">Absent</p>
                      <XCircle className="w-5 h-5 text-red-400" />
                    </div>
                    <p className="text-3xl font-bold text-red-300">{allAbsentDays}</p>
                    <p className="text-teal-200/60 text-xs mt-2">out of {allAttendance.length} days</p>
                  </div>
                </div>

                {/* Total Days */}
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/10 group-hover:to-blue-500/10 rounded-2xl blur-xl transition-all duration-500"></div>
                  <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-teal-200/70 text-xs font-medium uppercase tracking-wide">Total Days</p>
                      <Calendar className="w-5 h-5 text-cyan-400" />
                    </div>
                    <p className="text-3xl font-bold text-cyan-300">{allAttendance.length}</p>
                    <p className="text-teal-200/60 text-xs mt-2">school days</p>
                  </div>
                </div>
              </div>

              {/* Month Filter & Attendance Alert */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-teal-100 mb-2">Filter by Month</label>
                  <input
                    type="month"
                    value={filterMonth}
                    onChange={(e) => setFilterMonth(e.target.value)}
                    className="px-4 py-2.5 bg-slate-800/50 border border-teal-500/20 rounded-lg text-white focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 transition-all duration-300"
                  />
                </div>
                {attendancePercentage < 75 && (
                  <div className="flex-1 p-4 bg-amber-500/10 border border-amber-400/30 rounded-lg flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-amber-200 text-sm font-medium">Attendance Alert</p>
                      <p className="text-amber-200/70 text-xs">Your attendance is below 75%. Please improve.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Monthly Stats */}
              {filteredAttendance.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-white mb-4">Monthly Overview</h2>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-slate-800/40 border border-teal-500/20 rounded-xl p-4 text-center">
                      <p className="text-teal-200/70 text-xs uppercase mb-2">Present</p>
                      <p className="text-2xl font-bold text-emerald-300">{presentDays}</p>
                    </div>
                    <div className="bg-slate-800/40 border border-teal-500/20 rounded-xl p-4 text-center">
                      <p className="text-teal-200/70 text-xs uppercase mb-2">Attendance</p>
                      <p className="text-2xl font-bold text-teal-300">{attendancePercentage}%</p>
                    </div>
                    <div className="bg-slate-800/40 border border-teal-500/20 rounded-xl p-4 text-center">
                      <p className="text-teal-200/70 text-xs uppercase mb-2">Absent</p>
                      <p className="text-2xl font-bold text-red-300">{absentDays}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Detailed Attendance Table */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
                <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl overflow-hidden transition-all duration-300 backdrop-blur-xl">
                  
                  {/* Table Header */}
                  <div className="bg-slate-900/60 border-b border-teal-500/20 p-6">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-teal-400" />
                      <h3 className="text-lg font-semibold text-white">
                        Attendance Records {filterMonth && `(${new Date(filterMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })})`}
                      </h3>
                    </div>
                  </div>

                  {/* Table */}
                  <div className="overflow-x-auto">
                    {filteredAttendance.length > 0 ? (
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-teal-500/20 bg-slate-900/40">
                            <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Day</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Remark</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-teal-500/10">
                          {filteredAttendance.map((record) => {
                            const date = new Date(record.date);
                            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                            const isPresent = record.status === 'present';
                            return (
                              <tr key={record.id} className="hover:bg-white/5 transition-colors duration-200">
                                <td className="px-6 py-4">
                                  <p className="text-sm font-medium text-teal-100">{date.toLocaleDateString()}</p>
                                </td>
                                <td className="px-6 py-4">
                                  <p className="text-sm text-teal-200/80">{dayName}</p>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex items-center gap-2">
                                    {isPresent ? (
                                      <>
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 capitalize">
                                          {record.status}
                                        </span>
                                      </>
                                    ) : (
                                      <>
                                        <XCircle className="w-4 h-4 text-red-400" />
                                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-400/30 capitalize">
                                          {record.status}
                                        </span>
                                      </>
                                    )}
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <p className="text-sm text-teal-200/60">
                                    {isPresent ? '✓ Present' : '✗ Absent'}
                                  </p>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    ) : (
                      <div className="p-12 text-center">
                        <Calendar className="w-12 h-12 text-teal-500/30 mx-auto mb-4" />
                        <p className="text-teal-200/60">No attendance records for this month</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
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