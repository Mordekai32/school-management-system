import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, CheckCircle2, XCircle, Users, Save, RotateCcw } from 'lucide-react';

export default function Attendance() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Amara Johnson', class: '10A', rollNumber: '001' },
    { id: 2, name: 'Bright Kahoro', class: '10A', rollNumber: '002' },
    { id: 3, name: 'Diane Nziza', class: '10A', rollNumber: '003' },
    { id: 4, name: 'Etienne Ruaka', class: '10B', rollNumber: '004' },
    { id: 5, name: 'Fiona Mutesi', class: '10B', rollNumber: '005' },
    { id: 6, name: 'Gideon Mwangi', class: '9A', rollNumber: '006' },
    { id: 7, name: 'Hope Okafor', class: '9B', rollNumber: '007' },
    { id: 8, name: 'Iris Chen', class: '11A', rollNumber: '008' },
  ]);
  const [attendance, setAttendance] = useState({});
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [hasChanges, setHasChanges] = useState(false);
  const [filterClass, setFilterClass] = useState('');

  useEffect(() => {
    // Simulate fetching attendance for the date
    setAttendance({});
  }, [date]);

  const mark = (studentId, status) => {
    setAttendance({ ...attendance, [studentId]: status });
    setHasChanges(true);
  };

  const handleSave = async () => {
    try {
      setError('');
      setSuccess('');
      
      // Simulate API call
      const unmarkedCount = students.length - Object.keys(attendance).length;
      if (unmarkedCount > 0) {
        setError(`${unmarkedCount} student(s) not marked yet`);
        return;
      }

      setSuccess('Attendance saved successfully!');
      setHasChanges(false);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to save attendance');
    }
  };

  const handleReset = () => {
    setAttendance({});
    setHasChanges(false);
  };

  const filteredStudents = filterClass 
    ? students.filter(s => s.class === filterClass)
    : students;

  const presentCount = Object.values(attendance).filter(s => s === 'present').length;
  const absentCount = Object.values(attendance).filter(s => s === 'absent').length;
  const markedCount = Object.keys(attendance).length;
  const totalCount = students.length;

  const uniqueClasses = [...new Set(students.map(s => s.class))].sort();

  const getStatusColor = (status) => {
    if (status === 'present') return { bg: 'bg-emerald-500/20', border: 'border-emerald-400/50', text: 'text-emerald-300', icon: CheckCircle2 };
    if (status === 'absent') return { bg: 'bg-red-500/20', border: 'border-red-400/50', text: 'text-red-300', icon: XCircle };
    return { bg: 'bg-slate-500/20', border: 'border-slate-400/30', text: 'text-slate-300', icon: Users };
  };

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
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-teal-500/10 rounded-lg border border-teal-500/30">
                  <Calendar className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                    Mark Attendance
                  </h1>
                  <p className="text-teal-200/60 text-sm">Record student presence and absence</p>
                </div>
              </div>
              <div className="flex gap-3">
                {hasChanges && (
                  <>
                    <button
                      onClick={handleReset}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm bg-slate-700/50 border border-slate-500/30 text-slate-200 hover:bg-slate-700 transition-all duration-300"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reset
                    </button>
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-400/30 text-emerald-200 hover:border-emerald-400/60 hover:bg-emerald-500/30 transition-all duration-300"
                    >
                      <Save className="w-4 h-4" />
                      Save Attendance
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Date Selector */}
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-teal-100">Select Date:</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="px-4 py-2.5 bg-slate-800/50 border border-teal-500/20 rounded-lg text-white focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 transition-all duration-300"
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Success Message */}
          {success && (
            <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-400/50 rounded-xl flex items-start gap-3 backdrop-blur-sm animate-in fade-in">
              <div className="w-5 h-5 rounded-full bg-emerald-400/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-emerald-400 text-xs">✓</span>
              </div>
              <p className="text-emerald-200 text-sm font-medium">{success}</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-400/50 rounded-xl flex items-start gap-3 backdrop-blur-sm animate-in fade-in">
              <div className="w-5 h-5 rounded-full bg-red-400/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-red-400 text-xs">!</span>
              </div>
              <p className="text-red-200 text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {/* Total Students */}
            <div className="bg-slate-800/50 border border-teal-500/20 rounded-xl p-4">
              <p className="text-teal-200/70 text-xs uppercase font-medium mb-2">Total Students</p>
              <p className="text-2xl font-bold text-white">{totalCount}</p>
            </div>

            {/* Marked */}
            <div className="bg-slate-800/50 border border-teal-500/20 rounded-xl p-4">
              <p className="text-teal-200/70 text-xs uppercase font-medium mb-2">Marked</p>
              <p className="text-2xl font-bold text-teal-300">{markedCount}</p>
            </div>

            {/* Present */}
            <div className="bg-slate-800/50 border border-emerald-500/20 rounded-xl p-4">
              <p className="text-teal-200/70 text-xs uppercase font-medium mb-2">Present</p>
              <p className="text-2xl font-bold text-emerald-300">{presentCount}</p>
            </div>

            {/* Absent */}
            <div className="bg-slate-800/50 border border-red-500/20 rounded-xl p-4">
              <p className="text-teal-200/70 text-xs uppercase font-medium mb-2">Absent</p>
              <p className="text-2xl font-bold text-red-300">{absentCount}</p>
            </div>
          </div>

          {/* Class Filter */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-teal-100 mb-3">Filter by Class</label>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setFilterClass('')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  filterClass === ''
                    ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white'
                    : 'bg-slate-800/50 border border-teal-500/20 text-teal-200 hover:border-teal-400/40'
                }`}
              >
                All Classes
              </button>
              {uniqueClasses.map(cls => (
                <button
                  key={cls}
                  onClick={() => setFilterClass(cls)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    filterClass === cls
                      ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white'
                      : 'bg-slate-800/50 border border-teal-500/20 text-teal-200 hover:border-teal-400/40'
                  }`}
                >
                  {cls}
                </button>
              ))}
            </div>
          </div>

          {/* Attendance Table */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
            <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl overflow-hidden transition-all duration-300 backdrop-blur-xl">
              
              {/* Table Header */}
              <div className="bg-slate-900/60 border-b border-teal-500/20 p-6">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-teal-400" />
                  <h3 className="text-lg font-semibold text-white">Attendance Sheet ({filteredStudents.length} students)</h3>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-teal-500/20 bg-slate-900/40">
                      <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Class</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Roll No</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-teal-500/10">
                    {filteredStudents.map((student) => {
                      const status = attendance[student.id];
                      const statusConfig = getStatusColor(status);
                      const StatusIcon = statusConfig.icon;
                      return (
                        <tr key={student.id} className="hover:bg-white/5 transition-colors duration-200">
                          <td className="px-6 py-4">
                            <p className="text-sm font-medium text-teal-100">{student.name}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-700/50 text-teal-300 border border-teal-500/30">
                              {student.class}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-semibold text-white">{student.rollNumber}</p>
                          </td>
                          <td className="px-6 py-4">
                            {status ? (
                              <div className="flex items-center gap-2">
                                <StatusIcon className="w-4 h-4" style={{ color: status === 'present' ? '#10b981' : '#ef4444' }} />
                                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusConfig.bg} ${statusConfig.text} border ${statusConfig.border} capitalize`}>
                                  {status}
                                </span>
                              </div>
                            ) : (
                              <span className="text-xs font-medium text-slate-400">Not marked</span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => mark(student.id, 'present')}
                                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-300 ${
                                  status === 'present'
                                    ? 'bg-emerald-500/30 border border-emerald-400/50 text-emerald-200'
                                    : 'bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/20'
                                }`}
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Present
                              </button>
                              <button
                                onClick={() => mark(student.id, 'absent')}
                                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-300 ${
                                  status === 'absent'
                                    ? 'bg-red-500/30 border border-red-400/50 text-red-200'
                                    : 'bg-red-500/10 border border-red-400/30 text-red-300 hover:bg-red-500/20'
                                }`}
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                Absent
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-8 p-4 bg-slate-800/30 border border-teal-500/20 rounded-xl">
            <p className="text-xs font-semibold text-teal-100 mb-3">Legend</p>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-xs text-teal-200/80">Present</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-xs text-teal-200/80">Absent</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-500"></div>
                <span className="text-xs text-teal-200/80">Not Marked</span>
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