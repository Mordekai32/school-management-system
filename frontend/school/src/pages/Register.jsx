import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student'
  });
  
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationStates, setValidationStates] = useState({
    name: false,
    email: false,
    password: false,
    match: false
  });
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Real-time validation
    if (name === 'name') {
      setValidationStates(prev => ({ ...prev, name: value.trim().length >= 2 }));
    } else if (name === 'email') {
      setValidationStates(prev => ({ ...prev, email: validateEmail(value) }));
    } else if (name === 'password') {
      setValidationStates(prev => ({ 
        ...prev, 
        password: value.length >= 6,
        match: value === formData.confirmPassword && value.length >= 6
      }));
    } else if (name === 'confirmPassword') {
      setValidationStates(prev => ({ 
        ...prev, 
        match: value === formData.password && value.length >= 6
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setIsLoading(false);
      return;
    }

    if (!validateEmail(formData.email)) {
      setError('Please enter a valid email');
      setIsLoading(false);
      return;
    }

    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
      setIsLoading(false);
    }
  };

  const isFormValid = validationStates.name && validationStates.email && validationStates.password && validationStates.match;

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
        <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-500 rounded-2xl blur-2xl opacity-20 animate-pulse"></div>
        <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-600 to-emerald-600 rounded-2xl opacity-10"></div>

        {/* Card */}
        <div className="relative bg-gradient-to-br from-slate-800/95 via-teal-900/40 to-slate-900/95 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-xl overflow-hidden">
          
          {/* Decorative top line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-50"></div>

          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div style={{
              backgroundImage: 'radial-gradient(circle at 20% 50%, teal 0%, transparent 50%), radial-gradient(circle at 80% 80%, emerald 0%, transparent 50%)',
              backgroundSize: '100% 100%',
              backgroundPosition: '0% 0%'
            }} className="absolute inset-0 animate-pulse"></div>
          </div>

          {/* Content */}
          <div className="relative z-20">
            {/* Header */}
            <div className="mb-6 text-center">
              {/* Icon */}
              <div className="flex items-center justify-center mb-3">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-500 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-all duration-500"></div>
                  <div className="relative w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-2xl font-bold text-white mb-1 tracking-tight">
                Join Us
              </h1>
              <p className="text-teal-200/80 text-xs font-light tracking-wide">
                School Management System
              </p>
            </div>

            {/* Error message */}
            {error && (
              <div className="mb-4 p-3 bg-red-500/10 border border-red-400/50 rounded-lg flex items-start gap-2 backdrop-blur-sm animate-in fade-in">
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-200 text-xs font-medium">{error}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Full Name Input */}
              <div className="group/input">
                <label className="block text-xs font-semibold text-teal-100 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm"
                    placeholder="username"
                    required
                  />
                  {validationStates.name && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                  )}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-focus-within/input:from-teal-500/10 group-focus-within/input:to-cyan-500/10 transition-all duration-300 pointer-events-none"></div>
                </div>
              </div>

              {/* Email Input */}
              <div className="group/input">
                <label className="block text-xs font-semibold text-teal-100 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm"
                    placeholder="your@school.edu"
                    required
                  />
                  {validationStates.email && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                  )}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-focus-within/input:from-teal-500/10 group-focus-within/input:to-cyan-500/10 transition-all duration-300 pointer-events-none"></div>
                </div>
              </div>

              {/* Password Input */}
              <div className="group/input">
                <label className="block text-xs font-semibold text-teal-100 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm pr-10"
                    placeholder="At least 6 characters"
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-300 transition-colors duration-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-focus-within/input:from-teal-500/10 group-focus-within/input:to-cyan-500/10 transition-all duration-300 pointer-events-none"></div>
                </div>
              </div>

              {/* Confirm Password Input */}
              <div className="group/input">
                <label className="block text-xs font-semibold text-teal-100 mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 bg-white/5 border border-teal-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm font-light text-sm pr-10"
                    placeholder="Re-enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-300 transition-colors duration-300"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  {formData.confirmPassword && validationStates.match && (
                    <div className="absolute right-10 top-1/2 -translate-y-1/2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                  )}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-focus-within/input:from-teal-500/10 group-focus-within/input:to-cyan-500/10 transition-all duration-300 pointer-events-none"></div>
                </div>
              </div>

              {/* Role Selection */}
              <div>
                <label className="block text-xs font-semibold text-teal-100 mb-2">
                  I am a
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: 'student', label: 'Student' },
                    { value: 'teacher', label: 'Teacher' },
                    { value: 'admin', label: 'Admin' }
                  ].map(role => (
                    <label key={role.value} className="cursor-pointer group">
                      <input
                        type="radio"
                        name="role"
                        value={role.value}
                        checked={formData.role === role.value}
                        onChange={handleChange}
                        className="hidden"
                      />
                      <div className={`p-2.5 rounded-lg text-center text-xs font-semibold transition-all duration-300 border ${
                        formData.role === role.value
                          ? 'bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-500 text-white border-teal-300 shadow-lg shadow-teal-500/30'
                          : 'bg-white/5 text-teal-200 border-teal-500/30 hover:border-teal-400/50 hover:bg-white/10'
                      }`}>
                        {role.label}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!isFormValid || isLoading}
                className={`w-full py-2.5 px-3 rounded-lg font-semibold transition-all duration-300 mt-5 flex items-center justify-center gap-2 relative group overflow-hidden text-sm ${
                  isFormValid && !isLoading
                    ? 'bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-500 text-white hover:shadow-2xl hover:shadow-teal-500/50 transform hover:-translate-y-0.5 active:translate-y-0'
                    : 'bg-slate-700/50 text-slate-500 cursor-not-allowed'
                }`}
              >
                {/* Shine effect on hover */}
                {isFormValid && !isLoading && (
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                )}
                
                <div className="relative flex items-center gap-1.5">
                  {isLoading ? (
                    <>
                      <div className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin"></div>
                      <span>Creating...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      <span>Create Account</span>
                    </>
                  )}
                </div>
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-700/50"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-2 bg-slate-900/80 text-slate-400 text-xs font-light">OR</span>
              </div>
            </div>

            {/* Sign In Link */}
            <Link
              to="/login"
              className="block w-full text-center py-2.5 px-3 rounded-lg font-semibold text-teal-200 border border-teal-500/40 hover:border-teal-400 hover:bg-teal-500/10 hover:text-teal-100 transition-all duration-300 group text-sm"
            >
              Already have an account? Sign In
            </Link>

            {/* Footer text */}
            <p className="text-center text-slate-400 text-xs mt-4 font-light">
              By creating an account, you agree to our Terms of Service and Privacy Policy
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