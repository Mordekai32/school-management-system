import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { TrendingUp, BookOpen, Award, BarChart3, Download } from 'lucide-react';

export default function MyMarks() {
  const { user } = useAuth();
  const [marks, setMarks] = useState([
    { id: 1, studentId: user?.studentId || 1, subject: 'Mathematics', exam: 'Mid-term', marksObtained: 88, totalMarks: 100 },
    { id: 2, studentId: user?.studentId || 1, subject: 'English', exam: 'Mid-term', marksObtained: 92, totalMarks: 100 },
    { id: 3, studentId: user?.studentId || 1, subject: 'Science', exam: 'Quiz', marksObtained: 79, totalMarks: 100 },
    { id: 4, studentId: user?.studentId || 1, subject: 'History', exam: 'Mid-term', marksObtained: 85, totalMarks: 100 },
    { id: 5, studentId: user?.studentId || 1, subject: 'Physics', exam: 'Lab Test', marksObtained: 82, totalMarks: 100 },
    { id: 6, studentId: user?.studentId || 1, subject: 'Chemistry', exam: 'Quiz', marksObtained: 88, totalMarks: 100 }
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Simulate data loading
    setLoading(false);
  }, []);

  const calculatePercentage = (obtained, total) => {
    return Math.round((obtained / total) * 100);
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return { grade: 'A+', color: 'from-emerald-500 to-teal-500', bgColor: 'bg-emerald-500/20', textColor: 'text-emerald-300' };
    if (percentage >= 80) return { grade: 'A', color: 'from-teal-500 to-cyan-500', bgColor: 'bg-teal-500/20', textColor: 'text-teal-300' };
    if (percentage >= 70) return { grade: 'B', color: 'from-cyan-500 to-blue-500', bgColor: 'bg-cyan-500/20', textColor: 'text-cyan-300' };
    if (percentage >= 60) return { grade: 'C', color: 'from-amber-500 to-orange-500', bgColor: 'bg-amber-500/20', textColor: 'text-amber-300' };
    return { grade: 'D', color: 'from-red-500 to-orange-500', bgColor: 'bg-red-500/20', textColor: 'text-red-300' };
  };

  const filteredMarks = marks.filter(m => m.studentId === user?.studentId);
  const averagePercentage = filteredMarks.length > 0
    ? Math.round(filteredMarks.reduce((acc, m) => acc + calculatePercentage(m.marksObtained, m.totalMarks), 0) / filteredMarks.length)
    : 0;

  const subjectStats = filteredMarks.reduce((acc, mark) => {
    const existing = acc.find(s => s.subject === mark.subject);
    if (existing) {
      existing.marks.push(mark);
      existing.average = Math.round(existing.marks.reduce((a, m) => a + calculatePercentage(m.marksObtained, m.totalMarks), 0) / existing.marks.length);
    } else {
      acc.push({ 
        subject: mark.subject, 
        marks: [mark], 
        average: calculatePercentage(mark.marksObtained, mark.totalMarks) 
      });
    }
    return acc;
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-900 flex items-center justify-center">
        <div className="text-xl text-white">Loading your marks...</div>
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
                  <BookOpen className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                    My Marks
                  </h1>
                  <p className="text-teal-200/60 text-sm">View your examination results</p>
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
          {filteredMarks.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 text-teal-500/30 mx-auto mb-4" />
              <p className="text-teal-200/60 text-lg">No marks available yet</p>
            </div>
          ) : (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Overall Average */}
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/10 group-hover:to-cyan-500/10 rounded-2xl blur-xl transition-all duration-500"></div>
                  <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-teal-200/70 text-sm font-medium uppercase tracking-wide">Overall Average</p>
                      <TrendingUp className="w-5 h-5 text-teal-400" />
                    </div>
                    <p className="text-4xl font-bold text-white mb-2">{averagePercentage}%</p>
                    <div className="w-full h-2 bg-slate-700/50 rounded-full overflow-hidden border border-teal-500/20">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
                        style={{ width: `${averagePercentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Total Exams */}
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/10 group-hover:to-teal-500/10 rounded-2xl blur-xl transition-all duration-500"></div>
                  <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-teal-200/70 text-sm font-medium uppercase tracking-wide">Exams Taken</p>
                      <BarChart3 className="w-5 h-5 text-emerald-400" />
                    </div>
                    <p className="text-4xl font-bold text-white mb-2">{filteredMarks.length}</p>
                    <p className="text-teal-200/60 text-xs">Across {subjectStats.length} subjects</p>
                  </div>
                </div>

                {/* Best Subject */}
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 to-orange-500/0 group-hover:from-amber-500/10 group-hover:to-orange-500/10 rounded-2xl blur-xl transition-all duration-500"></div>
                  <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-teal-200/70 text-sm font-medium uppercase tracking-wide">Best Subject</p>
                      <Award className="w-5 h-5 text-amber-400" />
                    </div>
                    {subjectStats.length > 0 && (
                      <>
                        <p className="text-xl font-bold text-white mb-2">{subjectStats.reduce((best, s) => s.average > best.average ? s : best).subject}</p>
                        <p className="text-amber-300 font-semibold">{Math.max(...subjectStats.map(s => s.average))}%</p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Subject-wise Performance */}
              <div className="mb-8">
                <h2 className="text-lg font-semibold text-white mb-4">Subject Performance</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {subjectStats.map((subject, idx) => {
                    const { grade, color, bgColor, textColor } = getGrade(subject.average);
                    return (
                      <div key={idx} className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-xl blur-lg transition-all duration-500"></div>
                        <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-xl p-4 transition-all duration-300 backdrop-blur-xl">
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-sm font-semibold text-teal-100">{subject.subject}</p>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${bgColor} ${textColor} border border-teal-500/30`}>
                              {grade}
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-700/50 rounded-full overflow-hidden border border-teal-500/20">
                            <div
                              className={`h-full bg-gradient-to-r ${color}`}
                              style={{ width: `${subject.average}%` }}
                            ></div>
                          </div>
                          <p className="text-xs text-teal-200/60 mt-2">{subject.average}% • {subject.marks.length} exam(s)</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Detailed Marks Table */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
                <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl overflow-hidden transition-all duration-300 backdrop-blur-xl">
                  
                  {/* Table Header */}
                  <div className="bg-slate-900/60 border-b border-teal-500/20 p-6">
                    <div className="flex items-center gap-3">
                      <BarChart3 className="w-5 h-5 text-teal-400" />
                      <h3 className="text-lg font-semibold text-white">Detailed Results</h3>
                    </div>
                  </div>

                  {/* Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-teal-500/20 bg-slate-900/40">
                          <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Subject</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Exam Type</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Marks</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Percentage</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Grade</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-teal-500/10">
                        {filteredMarks.map((mark) => {
                          const percentage = calculatePercentage(mark.marksObtained, mark.totalMarks);
                          const { grade, bgColor, textColor } = getGrade(percentage);
                          const isPassed = percentage >= 40;
                          return (
                            <tr key={mark.id} className="hover:bg-white/5 transition-colors duration-200">
                              <td className="px-6 py-4">
                                <p className="text-sm font-medium text-teal-100">{mark.subject}</p>
                              </td>
                              <td className="px-6 py-4">
                                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30">
                                  {mark.exam}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <p className="text-sm font-semibold text-white">{mark.marksObtained}/{mark.totalMarks}</p>
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                  <div className="flex-1 h-2 bg-slate-700/50 rounded-full overflow-hidden border border-teal-500/20 w-20">
                                    <div
                                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
                                      style={{ width: `${percentage}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-xs font-semibold text-teal-300">{percentage}%</span>
                                </div>
                              </td>
                              <td className="px-6 py-4">
                                <span className={`text-sm font-bold ${textColor}`}>{grade}</span>
                              </td>
                              <td className="px-6 py-4">
                                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                                  isPassed 
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' 
                                    : 'bg-red-500/20 text-red-300 border border-red-400/30'
                                }`}>
                                  {isPassed ? '✓ Passed' : '✗ Failed'}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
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