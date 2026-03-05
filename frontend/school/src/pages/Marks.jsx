import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, Edit3, Search, TrendingUp, BookOpen } from 'lucide-react';

export default function Marks() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Amara Johnson' },
    { id: 2, name: 'Bright Kahoro' },
    { id: 3, name: 'Diane Nziza' },
    { id: 4, name: 'Etienne Ruaka' },
    { id: 5, name: 'Fiona Mutesi' }
  ]);
  const [form, setForm] = useState({ 
    studentId: '', 
    subject: '', 
    exam: '', 
    marksObtained: '', 
    totalMarks: '100' 
  });
  const [marksList, setMarksList] = useState([
    { id: 1, Student: { name: 'Amara Johnson' }, subject: 'Mathematics', exam: 'Mid-term', marksObtained: 88, totalMarks: 100 },
    { id: 2, Student: { name: 'Bright Kahoro' }, subject: 'English', exam: 'Mid-term', marksObtained: 92, totalMarks: 100 },
    { id: 3, Student: { name: 'Diane Nziza' }, subject: 'Science', exam: 'Quiz', marksObtained: 79, totalMarks: 100 },
    { id: 4, Student: { name: 'Etienne Ruaka' }, subject: 'History', exam: 'Mid-term', marksObtained: 85, totalMarks: 100 },
    { id: 5, Student: { name: 'Fiona Mutesi' }, subject: 'Physics', exam: 'Lab Test', marksObtained: 82, totalMarks: 100 },
    { id: 6, Student: { name: 'Amara Johnson' }, subject: 'English', exam: 'Quiz', marksObtained: 95, totalMarks: 100 },
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    // Simulate data loading
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.studentId || !form.subject || !form.exam || !form.marksObtained) {
      setError('Please fill all required fields');
      return;
    }

    if (form.marksObtained > form.totalMarks) {
      setError('Marks obtained cannot exceed total marks');
      return;
    }

    try {
      // Simulate API call
      const newMark = {
        id: marksList.length + 1,
        Student: { name: students.find(s => s.id == form.studentId)?.name },
        subject: form.subject,
        exam: form.exam,
        marksObtained: parseInt(form.marksObtained),
        totalMarks: parseInt(form.totalMarks)
      };
      
      setMarksList([...marksList, newMark]);
      setForm({ studentId: '', subject: '', exam: '', marksObtained: '', totalMarks: '100' });
      setSuccess('Marks added successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to add marks. Please try again.');
    }
  };

  const handleDelete = (id) => {
    setMarksList(marksList.filter(m => m.id !== id));
    setSuccess('Record deleted successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const filteredMarks = marksList.filter(m =>
    m.Student?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const calculatePercentage = (obtained, total) => {
    return Math.round((obtained / total) * 100);
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return { grade: 'A+', color: 'text-emerald-400' };
    if (percentage >= 80) return { grade: 'A', color: 'text-teal-400' };
    if (percentage >= 70) return { grade: 'B', color: 'text-cyan-400' };
    if (percentage >= 60) return { grade: 'C', color: 'text-amber-400' };
    return { grade: 'D', color: 'text-red-400' };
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
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-teal-500/10 rounded-lg border border-teal-500/30">
                <TrendingUp className="w-6 h-6 text-teal-400" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                Marks Management
              </h1>
            </div>
            <p className="text-teal-200/60 text-sm">Manage and track student examination marks</p>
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

          {/* Form Section */}
          <div className="group relative mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
            <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-teal-500/5 rounded-full -mr-20 -mt-20"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <Plus className="w-5 h-5 text-teal-400" />
                  <h2 className="text-lg font-semibold text-white">Add New Marks</h2>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {/* Student Select */}
                  <div className="group/input">
                    <label className="block text-xs font-semibold text-teal-100 mb-2">Student *</label>
                    <select
                      name="studentId"
                      value={form.studentId}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm"
                      required
                    >
                      <option value="">Select...</option>
                      {students.map(s => (
                        <option key={s.id} value={s.id} className="bg-slate-800">{s.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Subject */}
                  <div className="group/input">
                    <label className="block text-xs font-semibold text-teal-100 mb-2">Subject *</label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="e.g., Mathematics"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm"
                      required
                    />
                  </div>

                  {/* Exam */}
                  <div className="group/input">
                    <label className="block text-xs font-semibold text-teal-100 mb-2">Exam *</label>
                    <input
                      type="text"
                      name="exam"
                      placeholder="e.g., Mid-term"
                      value={form.exam}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm"
                      required
                    />
                  </div>

                  {/* Marks Obtained */}
                  <div className="group/input">
                    <label className="block text-xs font-semibold text-teal-100 mb-2">Obtained *</label>
                    <input
                      type="number"
                      name="marksObtained"
                      placeholder="0"
                      value={form.marksObtained}
                      onChange={handleChange}
                      min="0"
                      className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm"
                      required
                    />
                  </div>

                  {/* Total Marks */}
                  <div className="group/input">
                    <label className="block text-xs font-semibold text-teal-100 mb-2">Total</label>
                    <input
                      type="number"
                      name="totalMarks"
                      placeholder="100"
                      value={form.totalMarks}
                      onChange={handleChange}
                      min="1"
                      className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="md:col-span-2 lg:col-span-1 mt-6 w-full py-2.5 px-4 rounded-lg font-semibold text-sm bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-500 text-white hover:shadow-2xl hover:shadow-teal-500/50 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Marks
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-400" />
              <input
                type="text"
                placeholder="Search by student name or subject..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 pl-10 py-3 bg-slate-800/50 border border-teal-500/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-slate-800/70 transition-all duration-300 backdrop-blur-sm"
              />
            </div>
          </div>

          {/* Table Section */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
            <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl overflow-hidden transition-all duration-300 backdrop-blur-xl">
              
              {/* Table Header */}
              <div className="bg-slate-900/60 border-b border-teal-500/20 p-6">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-teal-400" />
                  <h3 className="text-lg font-semibold text-white">Marks Records ({filteredMarks.length})</h3>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                {filteredMarks.length > 0 ? (
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-teal-500/20 bg-slate-900/40">
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Student</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Subject</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Exam</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Marks</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Percentage</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Grade</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-teal-500/10">
                      {filteredMarks.map((mark) => {
                        const percentage = calculatePercentage(mark.marksObtained, mark.totalMarks);
                        const { grade, color } = getGrade(percentage);
                        return (
                          <tr key={mark.id} className="hover:bg-white/5 transition-colors duration-200">
                            <td className="px-6 py-4">
                              <p className="text-sm font-medium text-teal-100">{mark.Student?.name}</p>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-sm text-teal-200/80">{mark.subject}</p>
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
                                <div className="flex-1 h-2 bg-slate-700/50 rounded-full overflow-hidden border border-teal-500/20">
                                  <div
                                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
                                    style={{ width: `${percentage}%` }}
                                  ></div>
                                </div>
                                <span className="text-xs font-semibold text-teal-300 w-8">{percentage}%</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`text-sm font-bold ${color}`}>{grade}</span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => setEditingId(mark.id)}
                                  className="p-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 transition-colors duration-200"
                                  title="Edit"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDelete(mark.id)}
                                  className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 transition-colors duration-200"
                                  title="Delete"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                ) : (
                  <div className="p-12 text-center">
                    <BookOpen className="w-12 h-12 text-teal-500/30 mx-auto mb-4" />
                    <p className="text-teal-200/60">No marks records found</p>
                  </div>
                )}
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