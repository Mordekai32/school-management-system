import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Simulating API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsSubmitted(true);
    } catch (err) {
      setError('Failed to send reset email. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (isSubmitted) {
    return (
      <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
        {/* Premium gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-900"></div>
        
        {/* Animated gradient orbs */}
        <div className="absolute top-0 -left-40 w-96 h-96 bg-teal-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 -right-40 w-96 h-96 bg-emerald-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-cyan-400 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }}></div>

        {/* Floating animated particles */}
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-teal-300 rounded-full opacity-40"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + i}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`
              }}
            ></div>
          ))}
        </div>

        {/* Main container */}
        <div className="relative z-10 w-full max-w-md">
          {/* Outer glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-500 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
          <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-600 to-emerald-600 rounded-3xl opacity-10"></div>

          {/* Card */}
          <div className="relative bg-gradient-to-br from-slate-800/95 via-teal-900/40 to-slate-900/95 border border-teal-500/30 rounded-3xl p-8 shadow-2xl backdrop-blur-xl overflow-hidden">
            
            {/* Decorative top line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-50"></div>

            {/* Content */}
            <div className="relative z-20">
              {/* Success Icon */}
              <div className="flex items-center justify-center mb-8">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-all duration-500"></div>
                  <div className="relative w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-3xl font-bold text-white mb-3 text-center tracking-tight">
                Check Your Email
              </h1>
              <p className="text-teal-200/80 text-sm text-center font-light tracking-wide mb-8 leading-relaxed">
                We've sent a password reset link to<br />
                <span className="text-teal-100 font-medium">{email}</span>
              </p>

              {/* Steps */}
              <div className="space-y-4 mb-8">
                {[
                  { number: '1', text: 'Check your email inbox' },
                  { number: '2', text: 'Click the reset link' },
                  { number: '3', text: 'Create a new password' }
                ].map((step, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-teal-500/20 hover:border-teal-400/40 transition-all duration-300">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-bold">{step.number}</span>
                    </div>
                    <span className="text-teal-100 text-sm font-light">{step.text}</span>
                  </div>
                ))}
              </div>

              {/* Info box */}
              <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-400/30 mb-8">
                <p className="text-cyan-200 text-xs font-light leading-relaxed">
                  💡 Didn't receive the email? Check your spam folder or <button onClick={() => setIsSubmitted(false)} className="text-cyan-300 hover:text-cyan-100 font-medium transition-colors">try again</button>
                </p>
              </div>

              {/* Back to login button */}
              <Link
                to="/login"
                className="w-full py-3.5 px-4 rounded-xl font-semibold text-teal-200 border border-teal-500/40 hover:border-teal-400 hover:bg-teal-500/10 hover:text-teal-100 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Login
              </Link>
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

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-900"></div>
      
      {/* Animated gradient orbs */}
      <div className="absolute top-0 -left-40 w-96 h-96 bg-teal-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-emerald-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-cyan-400 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }}></div>

      {/* Floating animated particles */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-teal-300 rounded-full opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`
            }}
          ></div>
        ))}
      </div>

      {/* Main container */}
      <div className="relative z-10 w-full max-w-md">
        {/* Outer glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-500 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
        <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-600 to-emerald-600 rounded-3xl opacity-10"></div>

        {/* Card */}
        <div className="relative bg-gradient-to-br from-slate-800/95 via-teal-900/40 to-slate-900/95 border border-teal-500/30 rounded-3xl p-8 shadow-2xl backdrop-blur-xl overflow-hidden">
          
          {/* Decorative top line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-50"></div>

          {/* Content */}
          <div className="relative z-20">
            {/* Header */}
            <div className="mb-10 text-center">
              {/* Icon */}
              <div className="flex items-center justify-center mb-6">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-500 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-all duration-500"></div>
                  <div className="relative w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
                Reset Password
              </h1>
              <p className="text-teal-200/80 text-sm font-light tracking-wide">
                Enter your email to receive a reset link
              </p>
            </div>

            {/* Error message */}
            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-400/50 rounded-xl flex items-start gap-3 backdrop-blur-sm animate-in fade-in">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-200 text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="group/input">
                <label className="block text-sm font-semibold text-teal-100 mb-2.5">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    className="w-full px-5 py-3.5 bg-white/5 border border-teal-500/30 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light"
                    placeholder="your@school.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-focus-within/input:from-teal-500/10 group-focus-within/input:to-cyan-500/10 transition-all duration-300 pointer-events-none"></div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!isFormValid || isLoading}
                className={`w-full py-3.5 px-4 rounded-xl font-semibold transition-all duration-300 mt-8 flex items-center justify-center gap-2 relative group overflow-hidden ${
                  isFormValid && !isLoading
                    ? 'bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-500 text-white hover:shadow-2xl hover:shadow-teal-500/50 transform hover:-translate-y-1 active:translate-y-0'
                    : 'bg-slate-700/50 text-slate-500 cursor-not-allowed'
                }`}
              >
                {/* Shine effect on hover */}
                {isFormValid && !isLoading && (
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                )}
                
                <div className="relative flex items-center gap-2">
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-5 h-5" />
                      <span>Send Reset Link</span>
                    </>
                  )}
                </div>
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-700/50"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-3 bg-slate-900/80 text-slate-400 text-xs font-light tracking-wide">OR</span>
              </div>
            </div>

            {/* Back to login button */}
            <Link
              to="/login"
              className="block w-full text-center py-3.5 px-4 rounded-xl font-semibold text-teal-200 border border-teal-500/40 hover:border-teal-400 hover:bg-teal-500/10 hover:text-teal-100 transition-all duration-300 group"
            >
              <div className="flex items-center justify-center gap-2">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Login
              </div>
            </Link>

            {/* Footer text */}
            <p className="text-center text-slate-400 text-xs mt-6 font-light tracking-wide">
              Remember your password? <Link to="/login" className="text-teal-300 hover:text-teal-200 transition-colors">Sign in here</Link>
            </p>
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