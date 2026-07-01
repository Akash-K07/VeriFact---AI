import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Mail, Lock, User, UserPlus } from 'lucide-react';

const Signup = () => {
  const { user, signUp } = useAuth();
  const navigate = useNavigate();
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [terms, setTerms] = useState(false);
  
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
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
    setSuccessMsg('');

    if (!fullName || !email || !password || !confirmPassword) {
      setErrorMsg('All fields are required.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    if (!terms) {
      setErrorMsg('You must agree to the Terms of Service.');
      return;
    }

    setLoadingSubmit(true);
    try {
      await signUp(fullName, email, password);
      setSuccessMsg('Registration successful! Please check your email for a verification link, then log in.');
      // Clear forms
      setFullName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setTerms(false);
      
      // Auto redirect to login after 5 seconds
      setTimeout(() => {
        navigate('/login');
      }, 5000);
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoadingSubmit(false);
    }
  };

  const handleGoogleSignup = () => {
    alert("Google Signup Integration: In a production client, this triggers supabase.auth.signInWithOAuth({ provider: 'google' }).");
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

      {/* Main Signup Card */}
      <div className="w-full max-w-[480px] glass-panel-elevated p-8 text-center animate-slide-up flex flex-col gap-5 relative z-10">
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
          <div className="mt-1">
            <h2 className="text-2xl font-bold text-text-heading dark:text-dark-text">Create Account</h2>
            <p className="text-[14px] text-text-muted dark:text-text-disabled mt-1">Start auditing news verity with AI assistance</p>
          </div>
        </div>

        {errorMsg && (
          <div className="bg-status-fake/10 border border-status-fake/25 text-status-fake text-[13px] py-3 px-4 rounded-btn font-medium text-left animate-fade-in">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="bg-status-real/10 border border-status-real/25 text-status-real text-[13px] py-3 px-4 rounded-btn font-medium text-left animate-fade-in">
            {successMsg}
          </div>
        )}

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 text-left">
          {/* Full Name */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold text-text-heading dark:text-dark-text tracking-wide uppercase">Full Name</label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 h-4.5 w-4.5 text-text-muted dark:text-text-disabled" />
              <input
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-bg-sec dark:bg-dark-card border border-borderLight dark:border-dark-border rounded-input text-sm text-text-body dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-primary/50 dark:focus:ring-brand-accent/50 focus:bg-white dark:focus:bg-dark-bg transition-all"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold text-text-heading dark:text-dark-text tracking-wide uppercase">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 h-4.5 w-4.5 text-text-muted dark:text-text-disabled" />
              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-bg-sec dark:bg-dark-card border border-borderLight dark:border-dark-border rounded-input text-sm text-text-body dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-primary/50 dark:focus:ring-brand-accent/50 focus:bg-white dark:focus:bg-dark-bg transition-all"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold text-text-heading dark:text-dark-text tracking-wide uppercase">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 h-4.5 w-4.5 text-text-muted dark:text-text-disabled" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-bg-sec dark:bg-dark-card border border-borderLight dark:border-dark-border rounded-input text-sm text-text-body dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-primary/50 dark:focus:ring-brand-accent/50 focus:bg-white dark:focus:bg-dark-bg transition-all"
                required
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold text-text-heading dark:text-dark-text tracking-wide uppercase">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 h-4.5 w-4.5 text-text-muted dark:text-text-disabled" />
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-bg-sec dark:bg-dark-card border border-borderLight dark:border-dark-border rounded-input text-sm text-text-body dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-primary/50 dark:focus:ring-brand-accent/50 focus:bg-white dark:focus:bg-dark-bg transition-all"
                required
              />
            </div>
          </div>

          {/* Terms checkbox */}
          <label className="flex items-start gap-2.5 text-[13px] text-text-body dark:text-dark-text cursor-pointer select-none mt-1">
            <input
              type="checkbox"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
              className="h-4.5 w-4.5 text-brand-primary border-borderLight dark:border-dark-border rounded focus:ring-brand-primary focus:ring-opacity-25 mt-0.5"
            />
            <span>
              I agree to the{' '}
              <a href="#" onClick={(e) => { e.preventDefault(); alert("Terms of Service details placeholder."); }} className="text-brand-primary dark:text-brand-accent font-semibold hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" onClick={(e) => { e.preventDefault(); alert("Privacy Policy details placeholder."); }} className="text-brand-primary dark:text-brand-accent font-semibold hover:underline">
                Privacy Policy
              </a>
            </span>
          </label>

          {/* Submit */}
          <button
            type="submit"
            disabled={loadingSubmit}
            className="w-full mt-2.5 py-3 bg-brand-primary hover:bg-brand-hover text-white rounded-btn font-semibold flex items-center justify-center gap-2 shadow-glowPrimary disabled:opacity-50 transition-all text-sm"
          >
            {loadingSubmit ? (
              <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
            ) : (
              <UserPlus className="h-4.5 w-4.5" />
            )}
            <span>{loadingSubmit ? 'Registering Account...' : 'Create Account'}</span>
          </button>
        </form>

        {/* Separator */}
        <div className="relative flex items-center justify-center my-1.5">
          <div className="absolute w-full border-t border-borderLight dark:border-dark-border" />
          <span className="bg-white dark:bg-dark-card px-3 text-[12px] text-text-muted dark:text-text-disabled relative z-10 font-medium">
            OR CONTINUE WITH
          </span>
        </div>

        {/* Google OAuth Button */}
        <button
          onClick={handleGoogleSignup}
          className="w-full py-2.5 bg-white dark:bg-dark-card border border-borderLight dark:border-dark-border text-text-body dark:text-dark-text rounded-btn font-semibold flex items-center justify-center gap-2 hover:bg-bg-sec dark:hover:bg-dark-border transition-all text-sm"
        >
          <svg className="h-4.5 w-4.5 text-red-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 5.48 1 0 6.48 0 13s5.48 12 12.24 12c7.06 0 11.758-4.974 11.758-11.96 0-.807-.087-1.423-.193-1.755H12.24z"/>
          </svg>
          <span>Sign up with Google</span>
        </button>

        {/* Login Redirect */}
        <span className="text-[13px] text-text-muted dark:text-text-disabled">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-primary hover:text-brand-hover dark:text-brand-accent font-semibold">
            Log In
          </Link>
        </span>
      </div>
    </div>
  );
};

export default Signup;
