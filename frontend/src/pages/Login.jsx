import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Mail, Lock, LogIn } from 'lucide-react';

const Login = () => {
  const { user, signIn, theme } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loadingSubmit, setLoadingSubmit] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    setLoadingSubmit(true);
    try {
      await signIn(email, password);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoadingSubmit(false);
    }
  };

  const handleGoogleLogin = () => {
    alert("Google Auth Integration: In a production client, this triggers supabase.auth.signInWithOAuth({ provider: 'google' }). Mocking login response.");
  };

  return (
    <div className="min-h-screen bg-bg-main dark:bg-dark-bg flex items-center justify-center p-6 relative overflow-hidden transition-colors duration-300">
      {/* Background Motion Video */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-[0.14] dark:opacity-[0.12] filter brightness-[0.55] dark:brightness-[0.95] contrast-[1.2] dark:contrast-100 transition-all duration-300"
        >
          <source src="/bg-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-main dark:to-dark-bg opacity-35 pointer-events-none" />
      </div>

      {/* Background Decorative Rings */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-accent/15 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Main Login Card */}
      <div className="w-full max-w-[450px] glass-panel-elevated p-8 text-center animate-slide-up flex flex-col gap-6 relative z-10">
        {/* Header Logo */}
        <div className="flex flex-col items-center gap-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-brand-primary/10 p-2.5 rounded-xl">
              <ShieldCheck className="h-6 w-6 text-brand-primary dark:text-brand-accent" />
            </div>
            <span className="text-xl font-bold tracking-tight text-text-heading dark:text-dark-text">
              VeriFact<span className="text-brand-primary dark:text-brand-accent">AI</span>
            </span>
          </Link>
          <div className="mt-2">
            <h2 className="text-2xl font-bold text-text-heading dark:text-dark-text">Welcome Back</h2>
            <p className="text-[14px] text-text-muted dark:text-text-disabled mt-1">Access your veracity auditing suite</p>
          </div>
        </div>

        {errorMsg && (
          <div className="bg-status-fake/10 border border-status-fake/25 text-status-fake text-[13px] py-3 px-4 rounded-btn font-medium text-left">
            {errorMsg}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-text-heading dark:text-dark-text tracking-wide uppercase">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-muted dark:text-text-disabled" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-bg-sec dark:bg-dark-card border border-borderLight dark:border-dark-border rounded-input text-sm text-text-body dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-primary/50 dark:focus:ring-brand-accent/50 focus:bg-white dark:focus:bg-dark-bg transition-all"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-text-heading dark:text-dark-text tracking-wide uppercase">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-muted dark:text-text-disabled" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-bg-sec dark:bg-dark-card border border-borderLight dark:border-dark-border rounded-input text-sm text-text-body dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-primary/50 dark:focus:ring-brand-accent/50 focus:bg-white dark:focus:bg-dark-bg transition-all"
                required
              />
            </div>
          </div>

          {/* Remember and Forgot */}
          <div className="flex items-center justify-between text-[13px] mt-1">
            <label className="flex items-center gap-2 text-text-body dark:text-dark-text cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4.5 w-4.5 text-brand-primary border-borderLight dark:border-dark-border rounded focus:ring-brand-primary focus:ring-opacity-25"
              />
              <span>Remember me</span>
            </label>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); alert("Forgot Password hook: Send standard Supabase auth.resetPasswordForEmail()."); }}
              className="text-brand-primary hover:text-brand-hover dark:text-brand-accent font-medium"
            >
              Forgot Password?
            </a>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loadingSubmit}
            className="w-full mt-2 py-3 bg-brand-primary hover:bg-brand-hover text-white rounded-btn font-semibold flex items-center justify-center gap-2 shadow-glowPrimary disabled:opacity-50 transition-all text-sm"
          >
            {loadingSubmit ? (
              <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
            ) : (
              <LogIn className="h-4 w-4" />
            )}
            <span>{loadingSubmit ? 'Signing In...' : 'Log In'}</span>
          </button>
        </form>

        {/* Separator */}
        <div className="relative flex items-center justify-center my-2">
          <div className="absolute w-full border-t border-borderLight dark:border-dark-border" />
          <span className="bg-white dark:bg-dark-card px-3 text-[12px] text-text-muted dark:text-text-disabled relative z-10 font-medium">
            OR CONTINUE WITH
          </span>
        </div>

        {/* Google OAuth Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full py-3 bg-white dark:bg-dark-card border border-borderLight dark:border-dark-border text-text-body dark:text-dark-text rounded-btn font-semibold flex items-center justify-center gap-2 hover:bg-bg-sec dark:hover:bg-dark-border transition-all text-sm"
        >
          <svg className="h-4.5 w-4.5 text-red-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 5.48 1 0 6.48 0 13s5.48 12 12.24 12c7.06 0 11.758-4.974 11.758-11.96 0-.807-.087-1.423-.193-1.755H12.24z"/>
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Register Redirect */}
        <span className="text-[13px] text-text-muted dark:text-text-disabled mt-2">
          Don't have an account?{' '}
          <Link to="/signup" className="text-brand-primary hover:text-brand-hover dark:text-brand-accent font-semibold">
            Create an Account
          </Link>
        </span>
      </div>
    </div>
  );
};

export default Login;
