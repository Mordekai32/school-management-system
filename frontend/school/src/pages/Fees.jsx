import { useState, useEffect } from 'react';
import axios from 'axios';
import { DollarSign, Plus, Trash2, CheckCircle2, Clock, AlertCircle, Search, CreditCard } from 'lucide-react';

export default function Fees() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Amara Johnson' },
    { id: 2, name: 'Bright Kahoro' },
    { id: 3, name: 'Diane Nziza' },
    { id: 4, name: 'Etienne Ruaka' },
    { id: 5, name: 'Fiona Mutesi' },
  ]);
  const [fees, setFees] = useState([
    { id: 1, studentId: 1, Student: { name: 'Amara Johnson' }, amount: 1200, dueDate: '2024-02-28', status: 'paid', paidDate: '2024-02-25' },
    { id: 2, studentId: 2, Student: { name: 'Bright Kahoro' }, amount: 1200, dueDate: '2024-03-31', status: 'pending', paidDate: null },
    { id: 3, studentId: 3, Student: { name: 'Diane Nziza' }, amount: 1200, dueDate: '2024-04-30', status: 'pending', paidDate: null },
    { id: 4, studentId: 4, Student: { name: 'Etienne Ruaka' }, amount: 500, dueDate: '2024-03-15', status: 'overdue', paidDate: null },
    { id: 5, studentId: 5, Student: { name: 'Fiona Mutesi' }, amount: 1200, dueDate: '2024-03-31', status: 'pending', paidDate: null },
  ]);
  const [form, setForm] = useState({ studentId: '', amount: '', dueDate: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('');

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

    if (!form.studentId || !form.amount || !form.dueDate) {
      setError('Please fill all required fields');
      return;
    }

    if (form.amount <= 0) {
      setError('Amount must be greater than 0');
      return;
    }

    try {
      const student = students.find(s => s.id == form.studentId);
      if (editingId) {
        setFees(fees.map(f => f.id === editingId 
          ? { ...f, studentId: form.studentId, Student: student, amount: parseFloat(form.amount), dueDate: form.dueDate }
          : f
        ));
        setSuccess('Fee record updated successfully!');
        setEditingId(null);
      } else {
        const newFee = {
          id: Math.max(...fees.map(f => f.id), 0) + 1,
          studentId: form.studentId,
          Student: student,
          amount: parseFloat(form.amount),
          dueDate: form.dueDate,
          status: 'pending',
          paidDate: null
        };
        setFees([...fees, newFee]);
        setSuccess('Fee record created successfully!');
      }
      setForm({ studentId: '', amount: '', dueDate: '' });
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to save fee record');
    }
  };

  const payFee = (id) => {
    setFees(fees.map(f => f.id === id ? { ...f, status: 'paid', paidDate: new Date().toISOString().split('T')[0] } : f));
    setSuccess('Fee marked as paid!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDelete = (id) => {
    setFees(fees.filter(f => f.id !== id));
    setSuccess('Fee record deleted!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleEdit = (fee) => {
    setForm({
      studentId: fee.studentId,
      amount: fee.amount,
      dueDate: fee.dueDate
    });
    setEditingId(fee.id);
  };

  const filteredFees = fees.filter(f => {
    const matchesSearch = f.Student?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.amount.toString().includes(searchTerm);
    const matchesStatus = !filterStatus || f.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const totalAmount = fees.reduce((sum, f) => sum + f.amount, 0);
  const paidAmount = fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
  const pendingAmount = fees.filter(f => f.status === 'pending').reduce((sum, f) => sum + f.amount, 0);
  const overdueAmount = fees.filter(f => f.status === 'overdue').reduce((sum, f) => sum + f.amount, 0);

  const getStatusColor = (status) => {
    switch(status) {
      case 'paid': return { bg: 'bg-emerald-500/20', border: 'border-emerald-400/30', text: 'text-emerald-300', icon: CheckCircle2 };
      case 'pending': return { bg: 'bg-amber-500/20', border: 'border-amber-400/30', text: 'text-amber-300', icon: Clock };
      case 'overdue': return { bg: 'bg-red-500/20', border: 'border-red-400/30', text: 'text-red-300', icon: AlertCircle };
      default: return { bg: 'bg-slate-500/20', border: 'border-slate-400/30', text: 'text-slate-300', icon: DollarSign };
    }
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
                <CreditCard className="w-6 h-6 text-teal-400" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                Fee Management
              </h1>
            </div>
            <p className="text-teal-200/60 text-sm">Create and manage student fee records</p>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Amount */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/10 group-hover:to-cyan-500/10 rounded-2xl blur-xl transition-all duration-500"></div>
              <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-teal-200/70 text-xs font-medium uppercase tracking-wide">Total Amount</p>
                  <DollarSign className="w-5 h-5 text-teal-400" />
                </div>
                <p className="text-3xl font-bold text-white">${totalAmount}</p>
              </div>
            </div>

            {/* Paid Amount */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/10 group-hover:to-teal-500/10 rounded-2xl blur-xl transition-all duration-500"></div>
              <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-teal-200/70 text-xs font-medium uppercase tracking-wide">Paid</p>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <p className="text-3xl font-bold text-emerald-300">${paidAmount}</p>
              </div>
            </div>

            {/* Pending Amount */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 to-orange-500/0 group-hover:from-amber-500/10 group-hover:to-orange-500/10 rounded-2xl blur-xl transition-all duration-500"></div>
              <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-teal-200/70 text-xs font-medium uppercase tracking-wide">Pending</p>
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
                <p className="text-3xl font-bold text-amber-300">${pendingAmount}</p>
              </div>
            </div>

            {/* Overdue Amount */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-orange-500/0 group-hover:from-red-500/10 group-hover:to-orange-500/10 rounded-2xl blur-xl transition-all duration-500"></div>
              <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-teal-200/70 text-xs font-medium uppercase tracking-wide">Overdue</p>
                  <AlertCircle className="w-5 h-5 text-red-400" />
                </div>
                <p className="text-3xl font-bold text-red-300">${overdueAmount}</p>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="group relative mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
            <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-teal-500/5 rounded-full -mr-20 -mt-20"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <Plus className="w-5 h-5 text-teal-400" />
                  <h2 className="text-lg font-semibold text-white">
                    {editingId ? 'Edit Fee Record' : 'Create Fee Record'}
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                      <option value="">Select Student</option>
                      {students.map(s => (
                        <option key={s.id} value={s.id} className="bg-slate-800">{s.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Amount */}
                  <div className="group/input">
                    <label className="block text-xs font-semibold text-teal-100 mb-2">Amount *</label>
                    <input
                      type="number"
                      name="amount"
                      placeholder="1200"
                      value={form.amount}
                      onChange={handleChange}
                      min="0"
                      step="0.01"
                      className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm"
                      required
                    />
                  </div>

                  {/* Due Date */}
                  <div className="group/input">
                    <label className="block text-xs font-semibold text-teal-100 mb-2">Due Date *</label>
                    <input
                      type="date"
                      name="dueDate"
                      value={form.dueDate}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="md:col-span-3 mt-2 w-full py-2.5 px-4 rounded-lg font-semibold text-sm bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-500 text-white hover:shadow-2xl hover:shadow-teal-500/50 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    {editingId ? 'Update Record' : 'Create Record'}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setForm({ studentId: '', amount: '', dueDate: '' });
                      }}
                      className="md:col-span-3 w-full py-2.5 px-4 rounded-lg font-semibold text-sm bg-slate-700/50 text-slate-300 hover:bg-slate-700 transition-all duration-300"
                    >
                      Cancel
                    </button>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-400" />
              <input
                type="text"
                placeholder="Search by student name or amount..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 pl-10 py-3 bg-slate-800/50 border border-teal-500/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-slate-800/70 transition-all duration-300 backdrop-blur-sm"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 bg-slate-800/50 border border-teal-500/20 rounded-lg text-white focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 transition-all duration-300"
            >
              <option value="">All Status</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>

          {/* Table Section */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
            <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl overflow-hidden transition-all duration-300 backdrop-blur-xl">
              
              {/* Table Header */}
              <div className="bg-slate-900/60 border-b border-teal-500/20 p-6">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-teal-400" />
                  <h3 className="text-lg font-semibold text-white">Fee Records ({filteredFees.length})</h3>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                {filteredFees.length > 0 ? (
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-teal-500/20 bg-slate-900/40">
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Student</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Amount</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Due Date</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Paid Date</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-teal-100 uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-teal-500/10">
                      {filteredFees.map((fee) => {
                        const statusConfig = getStatusColor(fee.status);
                        const StatusIcon = statusConfig.icon;
                        return (
                          <tr key={fee.id} className="hover:bg-white/5 transition-colors duration-200">
                            <td className="px-6 py-4">
                              <p className="text-sm font-medium text-teal-100">{fee.Student?.name}</p>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-sm font-bold text-white">${fee.amount}</p>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-sm text-teal-200/80">{new Date(fee.dueDate).toLocaleDateString()}</p>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-sm text-teal-200/80">{fee.paidDate ? new Date(fee.paidDate).toLocaleDateString() : '-'}</p>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <StatusIcon className="w-4 h-4" style={{ color: fee.status === 'paid' ? '#10b981' : fee.status === 'pending' ? '#f59e0b' : '#ef4444' }} />
                                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusConfig.bg} ${statusConfig.text} border ${statusConfig.border} capitalize`}>
                                  {fee.status}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                {fee.status === 'paid' ? (
                                  <span className="text-xs text-emerald-300 font-medium">✓ Paid</span>
                                ) : (
                                  <>
                                    <button
                                      onClick={() => payFee(fee.id)}
                                      className="p-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 transition-colors duration-200"
                                      title="Mark as Paid"
                                    >
                                      <CheckCircle2 className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => handleEdit(fee)}
                                      className="p-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 transition-colors duration-200"
                                      title="Edit"
                                    >
                                      <CreditCard className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => handleDelete(fee.id)}
                                      className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 transition-colors duration-200"
                                      title="Delete"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                ) : (
                  <div className="p-12 text-center">
                    <CreditCard className="w-12 h-12 text-teal-500/30 mx-auto mb-4" />
                    <p className="text-teal-200/60">No fee records found</p>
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