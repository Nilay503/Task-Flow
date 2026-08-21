import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Sun, Moon, Eye, EyeOff, CheckCircle2, Mail, Lock, User } from 'lucide-react';

interface RegisterScreenProps {
  onSwitchToLogin: () => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({ onSwitchToLogin }) => {
  const { register, isLoading, authError, clearError, themeMode, toggleTheme } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) return;
    try {
      await register(name, email, password);
    } catch (err) {
      // Error handled by AuthContext
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 sm:p-6 transition-colors duration-300 ${
      themeMode === 'light' ? 'bg-[#f8fafc] text-slate-900' : 'bg-[#090d16] text-slate-100'
    }`}>
      
      {/* Container - Vertical Stack for Mobile, Split Grid for Tablet/Desktop */}
      <div className="w-full max-w-md md:max-w-4xl flex flex-col md:grid md:grid-cols-2 gap-5 relative">
        
        {/* Theme Toggle Button Top Right */}
        <button
          onClick={toggleTheme}
          className={`absolute -top-12 right-0 p-2.5 rounded-2xl border transition z-30 ${
            themeMode === 'light'
              ? 'bg-white text-slate-700 border-slate-300 shadow-sm hover:bg-slate-50'
              : 'bg-slate-900 text-amber-300 border-slate-800 hover:bg-slate-800'
          }`}
          title="Toggle Theme Mode"
        >
          {themeMode === 'light' ? <Sun className="w-4 h-4 text-amber-600" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* TOP / LEFT HERO CARD: Focus Better */}
        <div className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between border shadow-lg relative overflow-hidden transition-all duration-300 ${
          themeMode === 'light'
            ? 'bg-white border-slate-200/80 shadow-slate-200/40'
            : 'bg-slate-900/90 border-slate-800/80 shadow-indigo-500/10'
        }`}>
          
          <div className="space-y-4 relative z-10">
            <div className="flex items-center justify-between">
              <span className="font-mono font-black text-xs tracking-tight text-indigo-600">taskpulse</span>
              <div className="w-8 h-8 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-slate-900 dark:text-white" />
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <h1 className={`text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight ${
                themeMode === 'light' ? 'text-slate-900' : 'text-white'
              }`}>
                Focus<br />Better.
              </h1>
              <p className={`text-xs sm:text-sm font-medium leading-relaxed ${
                themeMode === 'light' ? 'text-slate-500' : 'text-slate-400'
              }`}>
                Your physical workspace, digitized. Create your account to start managing tasks across devices.
              </p>
            </div>
          </div>

        </div>

        {/* BOTTOM / RIGHT FORM CARD */}
        <div className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-center border shadow-lg transition-all duration-300 ${
          themeMode === 'light'
            ? 'bg-white border-slate-200/80 shadow-slate-200/40'
            : 'bg-slate-900/90 border-slate-800/80 shadow-indigo-500/10'
        }`}>
          
          <div className="space-y-5">
            
            {/* Error Banner */}
            {authError && (
              <div className="p-3 bg-rose-500/15 border border-rose-500/30 rounded-xl text-xs font-bold text-rose-500 text-center animate-in fade-in">
                {authError}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Full Name */}
              <div className="space-y-1">
                <label className="block text-[11px] font-mono font-bold text-slate-500">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Alex Johnson"
                    value={name}
                    onChange={e => {
                      clearError();
                      setName(e.target.value);
                    }}
                    className={`w-full pl-10 pr-3.5 py-3 rounded-2xl border text-xs font-medium transition focus:outline-none focus:border-indigo-600 ${
                      themeMode === 'light'
                        ? 'bg-slate-100/80 text-slate-900 border-slate-200/80'
                        : 'bg-slate-950 text-slate-100 border-slate-800'
                    }`}
                  />
                  <User className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1">
                <label className="block text-[11px] font-mono font-bold text-slate-500">
                  Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={e => {
                      clearError();
                      setEmail(e.target.value);
                    }}
                    className={`w-full pl-10 pr-3.5 py-3 rounded-2xl border text-xs font-medium transition focus:outline-none focus:border-indigo-600 ${
                      themeMode === 'light'
                        ? 'bg-slate-100/80 text-slate-900 border-slate-200/80'
                        : 'bg-slate-950 text-slate-100 border-slate-800'
                    }`}
                  />
                  <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label className="block text-[11px] font-mono font-bold text-slate-500">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={e => {
                      clearError();
                      setPassword(e.target.value);
                    }}
                    className={`w-full pl-10 pr-10 py-3 rounded-2xl border text-xs font-mono font-medium transition focus:outline-none focus:border-indigo-600 ${
                      themeMode === 'light'
                        ? 'bg-slate-100/80 text-slate-900 border-slate-200/80'
                        : 'bg-slate-950 text-slate-100 border-slate-800'
                    }`}
                  />
                  <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-indigo-600 transition"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Primary Action Button: Create Account */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-slate-950 hover:bg-slate-900 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-black text-xs rounded-2xl shadow-md transition flex items-center justify-center space-x-2 transform active:scale-98"
              >
                <span>{isLoading ? 'Creating Account...' : 'Create Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Secondary Action Button: Return to Login */}
              <button
                type="button"
                onClick={onSwitchToLogin}
                className={`w-full py-3.5 rounded-2xl border text-xs font-black transition flex items-center justify-center ${
                  themeMode === 'light'
                    ? 'bg-white hover:bg-slate-50 text-slate-900 border-slate-900 shadow-sm'
                    : 'bg-slate-950 hover:bg-slate-800 text-white border-slate-700'
                }`}
              >
                Back to Login
              </button>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
};



