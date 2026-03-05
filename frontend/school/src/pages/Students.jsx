import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, Edit3, Search, Users, Mail, BookOpen, Hash } from 'lucide-react';

export default function Students() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Amara Johnson', email: 'amara@school.edu', class: '10A', rollNumber: '001' },
    { id: 2, name: 'Bright Kahoro', email: 'bright@school.edu', class: '10A', rollNumber: '002' },
    { id: 3, name: 'Diane Nziza', email: 'diane@school.edu', class: '10A', rollNumber: '003' },
    { id: 4, name: 'Etienne Ruaka', email: 'etienne@school.edu', class: '10B', rollNumber: '004' },
    { id: 5, name: 'Fiona Mutesi', email: 'fiona@school.edu', class: '10B', rollNumber: '005' },
    { id: 6, name: 'Gideon Mwangi', email: 'gideon@school.edu', class: '9A', rollNumber: '006' },
    { id: 7, name: 'Hope Okafor', email: 'hope@school.edu', class: '9B', rollNumber: '007' },
    { id: 8, name: 'Iris Chen', email: 'iris@school.edu', class: '11A', rollNumber: '008' },
  ]);
  const [form, setForm] = useState({ name: '', email: '', class: '', rollNumber: '' });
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

    if (!form.name || !form.email || !form.class || !form.rollNumber) {
      setError('Please fill all required fields');
      return;
    }

    if (!form.email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    try {
      if (editingId) {
        setStudents(students.map(s => s.id === editingId ? { ...form, id: editingId } : s));
        setSuccess('Student updated successfully!');
        setEditingId(null);
      } else {
        const newStudent = {
          id: Math.max(...students.map(s => s.id), 0) + 1,
          ...form
        };
        setStudents([...students, newStudent]);
        setSuccess('Student added successfully!');
      }
      setForm({ name: '', email: '', class: '', rollNumber: '' });
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to save student. Please try again.');
    }
  };

  const handleDelete = (id) => {
    setStudents(students.filter(s => s.id !== id));
    setSuccess('Student deleted successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleEdit = (student) => {
    setForm(student);
    setEditingId(student.id);
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.rollNumber.includes(searchTerm)
  );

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
                <Users className="w-6 h-6 text-teal-400" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                Student Registration
              </h1>
            </div>
            <p className="text-teal-200/60 text-sm">Manage and register students</p>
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
                  <h2 className="text-lg font-semibold text-white">
                    {editingId ? 'Edit Student' : 'Add New Student'}
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="group/input">
                    <label className="block text-xs font-semibold text-teal-100 mb-2">Full Name *</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm pl-10"
                        required
                      />
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-400" />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="group/input">
                    <label className="block text-xs font-semibold text-teal-100 mb-2">Email Address *</label>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        placeholder="student@school.edu"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm pl-10"
                        required
                      />
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-400" />
                    </div>
                  </div>

                  {/* Class */}
                  <div className="group/input">
                    <label className="block text-xs font-semibold text-teal-100 mb-2">Class *</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="class"
                        placeholder="10A"
                        value={form.class}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm pl-10"
                        required
                      />
                      <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-400" />
                    </div>
                  </div>

                  {/* Roll Number */}
                  <div className="group/input">
                    <label className="block text-xs font-semibold text-teal-100 mb-2">Roll Number *</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="rollNumber"
                        placeholder="001"
                        value={form.rollNumber}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm pl-10"
                        required
                      />
                      <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-400" />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="md:col-span-2 mt-4 w-full py-2.5 px-4 rounded-lg font-semibold text-sm bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-500 text-white hover:shadow-2xl hover:shadow-teal-500/50 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    {editingId ? 'Update Student' : 'Add Student'}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setForm({ name: '', email: '', class: '', rollNumber: '' });
                      }}
                      className="md:col-span-2 w-full py-2.5 px-4 rounded-lg font-semibold text-sm bg-slate-700/50 text-slate-300 hover:bg-slate-700 transition-all duration-300"
                    >
                      Cancel
                    </button>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* Search Section */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-400" />
              <input
                type="text"
                placeholder="Search by name, email, or roll number..."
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
                  <Users className="w-5 h-5 text-teal-400" />
                  <h3 className="text-lg font-semibold text-white">Student Records ({filteredStudents.length})</h3>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                {filteredStudents.length > 0 ? (
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-teal-500/20 bg-slate-900/40">
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Class</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Roll No</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-teal-500/10">
                      {filteredStudents.map((student) => (
                        <tr key={student.id} className="hover:bg-white/5 transition-colors duration-200">
                          <td className="px-6 py-4">
                            <p className="text-sm font-medium text-teal-100">{student.name}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-teal-200/80">{student.email}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30">
                              {student.class}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-semibold text-white">{student.rollNumber}</p>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleEdit(student)}
                                className="p-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 transition-colors duration-200"
                                title="Edit"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(student.id)}
                                className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 transition-colors duration-200"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="p-12 text-center">
                    <Users className="w-12 h-12 text-teal-500/30 mx-auto mb-4" />
                    <p className="text-teal-200/60">No students found</p>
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