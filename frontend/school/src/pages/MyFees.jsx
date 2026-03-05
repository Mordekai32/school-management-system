import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { DollarSign, CheckCircle2, Clock, AlertCircle, Download, CreditCard, TrendingUp } from 'lucide-react';

export default function MyFees() {
  const { user } = useAuth();
  const [fees, setFees] = useState([
    { id: 1, studentId: user?.studentId || 1, amount: 1200, dueDate: '2024-02-28', status: 'paid', paidDate: '2024-02-25' },
    { id: 2, studentId: user?.studentId || 1, amount: 1200, dueDate: '2024-03-31', status: 'pending', paidDate: null },
    { id: 3, studentId: user?.studentId || 1, amount: 1200, dueDate: '2024-04-30', status: 'pending', paidDate: null },
    { id: 4, studentId: user?.studentId || 1, amount: 500, dueDate: '2024-03-15', status: 'overdue', paidDate: null },
  ]);
  const [loading, setLoading] = useState(false);
  const [paymentModal, setPaymentModal] = useState(null);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    // Simulate data loading
    setLoading(false);
  }, []);

  const payFee = async (id) => {
    try {
      // Simulate API call
      setFees(fees.map(f => f.id === id ? { ...f, status: 'paid', paidDate: new Date().toISOString().split('T')[0] } : f));
      setSuccess('Payment successful! Thank you.');
      setPaymentModal(null);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredFees = fees.filter(f => f.studentId === (user?.studentId || 1));
  
  const totalAmount = filteredFees.reduce((sum, f) => sum + f.amount, 0);
  const paidAmount = filteredFees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
  const pendingAmount = filteredFees.filter(f => f.status === 'pending' || f.status === 'overdue').reduce((sum, f) => sum + f.amount, 0);
  const overdueAmount = filteredFees.filter(f => f.status === 'overdue').reduce((sum, f) => sum + f.amount, 0);

  const getStatusColor = (status) => {
    switch(status) {
      case 'paid': return { bg: 'bg-emerald-500/20', border: 'border-emerald-400/30', text: 'text-emerald-300', icon: CheckCircle2 };
      case 'pending': return { bg: 'bg-amber-500/20', border: 'border-amber-400/30', text: 'text-amber-300', icon: Clock };
      case 'overdue': return { bg: 'bg-red-500/20', border: 'border-red-400/30', text: 'text-red-300', icon: AlertCircle };
      default: return { bg: 'bg-slate-500/20', border: 'border-slate-400/30', text: 'text-slate-300', icon: DollarSign };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-900 flex items-center justify-center">
        <div className="text-xl text-white">Loading your fees...</div>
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
                  <DollarSign className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                    My Fees
                  </h1>
                  <p className="text-teal-200/60 text-sm">Manage your school fee payments</p>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm bg-gradient-to-r from-teal-500/20 to-cyan-500/20 border border-teal-400/30 text-teal-200 hover:border-teal-400/60 hover:bg-teal-500/30 transition-all duration-300">
                <Download className="w-4 h-4" />
                Download Receipt
              </button>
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
                <p className="text-teal-200/60 text-xs mt-2">for the year</p>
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
                <p className="text-teal-200/60 text-xs mt-2">{filteredFees.filter(f => f.status === 'paid').length} payment(s)</p>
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
                <p className="text-teal-200/60 text-xs mt-2">{filteredFees.filter(f => f.status === 'pending').length} pending</p>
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
                <p className="text-teal-200/60 text-xs mt-2">urgent payment</p>
              </div>
            </div>
          </div>

          {/* Payment Progress */}
          <div className="mb-8 group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
            <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Payment Progress</h3>
                <span className="text-sm font-semibold text-teal-300">{totalAmount > 0 ? Math.round((paidAmount / totalAmount) * 100) : 0}%</span>
              </div>
              <div className="w-full h-3 bg-slate-700/50 rounded-full overflow-hidden border border-teal-500/20">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                  style={{ width: `${totalAmount > 0 ? (paidAmount / totalAmount) * 100 : 0}%` }}
                ></div>
              </div>
              <p className="text-xs text-teal-200/60 mt-3">${paidAmount} of ${totalAmount} paid</p>
            </div>
          </div>

          {/* Fees Table */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-2xl blur-xl transition-all duration-500"></div>
            <div className="relative bg-slate-800/50 border border-teal-500/20 group-hover:border-teal-400/40 rounded-2xl overflow-hidden transition-all duration-300 backdrop-blur-xl">
              
              {/* Table Header */}
              <div className="bg-slate-900/60 border-b border-teal-500/20 p-6">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-teal-400" />
                  <h3 className="text-lg font-semibold text-white">Fee Records</h3>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                {filteredFees.length > 0 ? (
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-teal-500/20 bg-slate-900/40">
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
                                <StatusIcon className="w-4 h-4" style={{ color: statusConfig.text.split('-')[1] === '300' ? '#86efac' : statusConfig.text.split('-')[1] === '300' ? '#fcd34d' : '#ef4444' }} />
                                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusConfig.bg} ${statusConfig.text} border ${statusConfig.border} capitalize`}>
                                  {fee.status}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              {fee.status === 'pending' || fee.status === 'overdue' ? (
                                <button
                                  onClick={() => setPaymentModal(fee)}
                                  className="flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-xs bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-400/30 text-emerald-200 hover:border-emerald-400/60 hover:bg-emerald-500/30 transition-all duration-300"
                                >
                                  <CreditCard className="w-3 h-3" />
                                  Pay Now
                                </button>
                              ) : (
                                <span className="text-xs text-emerald-300 font-medium">✓ Paid</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                ) : (
                  <div className="p-12 text-center">
                    <DollarSign className="w-12 h-12 text-teal-500/30 mx-auto mb-4" />
                    <p className="text-teal-200/60">No fees found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {paymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="relative bg-gradient-to-br from-slate-800/95 via-teal-900/40 to-slate-900/95 border border-teal-500/30 rounded-2xl p-8 shadow-2xl backdrop-blur-xl max-w-md w-full">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-50"></div>
            
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Confirm Payment</h2>
              <p className="text-teal-200/80 text-sm">Complete your fee payment</p>
            </div>

            <div className="bg-slate-900/40 border border-teal-500/20 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-teal-200/70 text-sm">Amount Due</p>
                <p className="text-2xl font-bold text-white">${paymentModal.amount}</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-teal-200/70 text-sm">Due Date</p>
                <p className="text-teal-100 text-sm font-medium">{new Date(paymentModal.dueDate).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <button
                onClick={() => payFee(paymentModal.id)}
                className="w-full py-3 px-4 rounded-lg font-semibold text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:shadow-2xl hover:shadow-emerald-500/50 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                Pay ${paymentModal.amount}
              </button>
              <button
                onClick={() => setPaymentModal(null)}
                className="w-full py-3 px-4 rounded-lg font-semibold text-teal-200 border border-teal-500/40 hover:border-teal-400 hover:bg-teal-500/10 transition-all duration-300"
              >
                Cancel
              </button>
            </div>

            <p className="text-xs text-teal-200/60 text-center">
              Your payment will be processed securely
            </p>
          </div>
        </div>
      )}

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