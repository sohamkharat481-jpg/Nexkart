import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldAlert, Zap, User, Lock, Mail, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Auth: React.FC = () => {
  const { login, setActivePage } = useApp();

  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (authMode === 'login') {
      if (!email || !password) {
        setErrorMessage('All fields are required.');
        return;
      }
      // Standard credentials check or generic bypass
      if (email === 'admin@nexkart.com' && password === 'admin123') {
        login(email, 'admin');
        setActivePage('admin');
      } else {
        login(email, 'user');
        setActivePage('home');
      }
    } else if (authMode === 'signup') {
      if (!name || !email || !password) {
        setErrorMessage('All fields are required.');
        return;
      }
      login(email, 'user');
      setActivePage('home');
    } else {
      if (!email) {
        setErrorMessage('Please provide a valid email.');
        return;
      }
      setSuccessMessage('Password reset protocol initiated! Check your inbox.');
      setTimeout(() => setAuthMode('login'), 3000);
    }
  };

  const handleQuickDemoAuth = (role: 'user' | 'admin') => {
    if (role === 'admin') {
      login('admin@nexkart.com', 'admin');
      setActivePage('admin');
    } else {
      login('buyer@nexkart.com', 'user');
      setActivePage('home');
    }
  };

  return (
    <div id="auth_view" className="mx-auto max-w-md px-4 py-16 text-white pb-24 animate-fade-in">
      
      {/* Container Card */}
      <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 sm:p-8 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 h-16 w-16 bg-bento-accent/5 blur-xl rounded-full"></div>

        {/* Title logo branding */}
        <div className="text-center mb-8">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-bento-accent text-black mb-3.5 shadow-[0_0_15px_rgba(209,255,0,0.2)]">
            <Zap className="h-6 w-6 fill-black" />
          </div>
          <h2 className="text-xl font-black uppercase tracking-tight text-white italic">NEXKART Gateway</h2>
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Sleek authentication protocol</p>
        </div>

        {/* Dynamic Alerts */}
        {errorMessage && (
          <div id="auth_error" className="mb-4 rounded-xl bg-red-950/40 border border-red-900/60 p-3.5 text-xs font-medium text-red-400">
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div id="auth_success" className="mb-4 rounded-xl bg-bento-accent/10 border border-bento-accent/20 p-3.5 text-xs font-bold text-bento-accent">
            {successMessage}
          </div>
        )}

        {/* Quick Demo Bypass Panel - VERY helpful for client testing */}
        <div className="mb-6 rounded-2xl bg-zinc-950 border border-zinc-850 p-4 text-center">
          <p className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-2.5">Demo Account Sandbox</p>
          <div className="grid gap-2 grid-cols-2">
            <button
              id="demo_user_auth_btn"
              onClick={() => handleQuickDemoAuth('user')}
              className="rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 py-2 text-[9px] font-black uppercase tracking-widest text-zinc-300 transition-all cursor-pointer"
            >
              Buyer Portal
            </button>
            <button
              id="demo_admin_auth_btn"
              onClick={() => handleQuickDemoAuth('admin')}
              className="rounded-xl bg-bento-accent py-2 text-[9px] font-black uppercase tracking-widest text-black hover:bg-white transition-all cursor-pointer"
            >
              Admin Portal
            </button>
          </div>
        </div>

        {/* Core Form */}
        <form onSubmit={handleAuthSubmit} className="space-y-4">
          
          {authMode === 'signup' && (
            <div>
              <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Your Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600" />
                <input 
                  id="auth_name_input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Mercer"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 pl-10 pr-4 py-3 text-xs text-white focus:border-bento-accent focus:outline-none transition-all font-medium"
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Email coordinate</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600" />
              <input 
                id="auth_email_input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. buyer@nexkart.com"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 pl-10 pr-4 py-3 text-xs text-white focus:border-bento-accent focus:outline-none transition-all font-medium"
                required
              />
            </div>
          </div>

          {authMode !== 'forgot' && (
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500">Security Key</label>
                {authMode === 'login' && (
                  <button 
                    type="button" 
                    onClick={() => setAuthMode('forgot')}
                    className="text-[9px] text-zinc-500 hover:text-white underline cursor-pointer font-bold"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600" />
                <input 
                  id="auth_password_input"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 pl-10 pr-4 py-3 text-xs text-white focus:border-bento-accent focus:outline-none transition-all font-medium"
                  required
                />
              </div>
            </div>
          )}

          {/* Form Trigger CTA */}
          <button
            id="auth_submit_btn"
            type="submit"
            className="w-full flex items-center justify-center space-x-1.5 rounded-full bg-bento-accent hover:bg-white py-3.5 text-xs font-black uppercase tracking-widest text-black transition-all mt-6 cursor-pointer"
          >
            <span>
              {authMode === 'login' ? 'Access Account' : authMode === 'signup' ? 'Create Credentials' : 'Reset Protocol'}
            </span>
            <ChevronRight className="h-4 w-4" />
          </button>

        </form>

        {/* Toggles */}
        <div className="mt-6 text-center border-t border-zinc-800 pt-4 text-xs text-zinc-500 font-bold">
          {authMode === 'login' && (
            <p>
              New member?{' '}
              <button onClick={() => setAuthMode('signup')} className="text-white hover:text-bento-accent font-black uppercase tracking-wider text-[10px] ml-1.5 cursor-pointer">
                Create Account
              </button>
            </p>
          )}

          {authMode === 'signup' && (
            <p>
              Already verified?{' '}
              <button onClick={() => setAuthMode('login')} className="text-white hover:text-bento-accent font-black uppercase tracking-wider text-[10px] ml-1.5 cursor-pointer">
                Sign In
              </button>
            </p>
          )}

          {authMode === 'forgot' && (
            <button onClick={() => setAuthMode('login')} className="text-white hover:text-bento-accent font-black uppercase tracking-wider text-[10px] cursor-pointer">
              Return to Sign In
            </button>
          )}
        </div>

      </div>

    </div>
  );
};
