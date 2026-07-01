import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Sun, Moon, Menu, X, User } from 'lucide-react';

const Navbar = () => {
  const { user, theme, toggleTheme, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (err) {
      console.error("Sign out failed:", err);
    }
  };

  const activeClass = (path) => {
    return location.pathname === path
      ? "text-brand-primary font-semibold dark:text-brand-accent"
      : "text-text-body hover:text-brand-primary dark:text-text-disabled dark:hover:text-dark-text transition-colors";
  };

  return (
    <nav className="navbar-glass h-navbar px-6 md:px-12 flex items-center justify-between sticky top-0 z-50 shadow-sm">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <div className="bg-brand-primary/10 p-2 rounded-xl dark:bg-brand-accent/15">
          <ShieldCheck className="h-6 w-6 text-brand-primary dark:text-brand-accent" />
        </div>
        <span className="text-xl font-bold font-sans text-text-heading dark:text-dark-text">
          VeriFact<span className="text-brand-primary dark:text-brand-accent">AI</span>
        </span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center gap-8 font-medium">
        <Link to="/" className={activeClass('/')}> <b>Home</b>  </Link>
        <a href="#about" className="text-text-body hover:text-brand-primary dark:text-text-disabled dark:hover:text-dark-text transition-colors">About</a>
        <Link to="/detect" className={activeClass('/detect')}> <b>Fake News Detection</b></Link>
        <Link to="/check-link" className={activeClass('/check-link')}> <b>News Link Checker</b></Link>
        {user && <Link to="/dashboard" className={activeClass('/dashboard')}><b>Dashboard</b></Link>}
      </div>

      {/* Actions (Auth / Theme) */}
      <div className="hidden lg:flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-btn border border-border-light dark:border-dark-border text-text-muted hover:text-text-heading dark:text-text-disabled dark:hover:text-dark-text hover:bg-bg-sec dark:hover:bg-dark-card/50 transition-all"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        {user ? (
          <div className="flex items-center gap-3">
            <Link
              to="/profile"
              className="flex items-center gap-2 px-4 py-2 bg-bg-sec dark:bg-dark-card border border-border-light dark:border-dark-border rounded-btn text-text-body dark:text-dark-text hover:bg-border-light dark:hover:bg-dark-border transition-all"
            >
              <User className="h-4 w-4" />
              <span> <b>Profile</b>  </span>
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 border border-transparent bg-status-fake/10 text-status-fake rounded-btn font-semibold hover:bg-status-fake/20 transition-all"
            >
              <b>Logout</b>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-5 py-2.5 border border-brand-primary text-brand-primary rounded-btn font-semibold hover:bg-brand-primary/5 dark:border-brand-accent dark:text-brand-accent dark:hover:bg-brand-accent/5 transition-all text-[15px]"
            >
              <b>Login</b>
            </Link>
            <Link
              to="/signup"
              className="px-5 py-2.5 bg-brand-primary text-white rounded-btn font-semibold hover:bg-brand-hover transition-all shadow-glowPrimary text-[15px]"
            >
              <b>Signup</b>
            </Link>
          </div>
        )}
      </div>

      {/* Mobile Toggle & Actions */}
      <div className="flex lg:hidden items-center gap-3">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-btn border border-border-light dark:border-dark-border text-text-muted dark:text-text-disabled"
        >
          {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
        </button>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-btn border border-border-light dark:border-dark-border text-text-muted dark:text-text-disabled"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-navbar left-0 w-full bg-white dark:bg-dark-bg border-b border-border-light dark:border-dark-border flex flex-col p-6 gap-4 z-40 lg:hidden shadow-lg animate-slide-up">
          <Link to="/" onClick={() => setIsOpen(false)} className={activeClass('/')}>Home</Link>
          <a href="#about" onClick={() => setIsOpen(false)} className="text-text-body dark:text-text-disabled py-1">About</a>
          <Link to="/detect" onClick={() => setIsOpen(false)} className={activeClass('/detect')}>Fake News Detection</Link>
          <Link to="/check-link" onClick={() => setIsOpen(false)} className={activeClass('/check-link')}>News Link Checker</Link>
          {user && <Link to="/dashboard" onClick={() => setIsOpen(false)} className={activeClass('/dashboard')}>Dashboard</Link>}
          <hr className="border-border-light dark:border-dark-border my-2" />
          {user ? (
            <div className="flex flex-col gap-3">
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 py-3 bg-bg-sec dark:bg-dark-card border border-border-light dark:border-dark-border rounded-btn text-text-body dark:text-dark-text"
              >
                <User className="h-4 w-4" />
                <span>Profile</span>
              </Link>
              <button
                onClick={() => { setIsOpen(false); handleLogout(); }}
                className="py-3 bg-status-fake/10 text-status-fake rounded-btn font-semibold hover:bg-status-fake/20 transition-all text-center"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="py-3 border border-brand-primary text-brand-primary text-center rounded-btn font-semibold dark:border-brand-accent dark:text-brand-accent"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setIsOpen(false)}
                className="py-3 bg-brand-primary text-white text-center rounded-btn font-semibold hover:bg-brand-hover shadow-glowPrimary"
              >
                Signup
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
