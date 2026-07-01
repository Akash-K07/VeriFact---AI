import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Newspaper,
  Link as LinkIcon,
  History,
  User,
  LogOut,
  ShieldCheck,
  Sun,
  Moon,
  Menu,
  X
} from 'lucide-react';

const Sidebar = () => {
  const { user, profile, theme, toggleTheme, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (err) {
      console.error("Sign out failed:", err);
    }
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Text Analysis', path: '/detect', icon: Newspaper },
    { name: 'Link Checker', path: '/check-link', icon: LinkIcon },
    { name: 'Prediction History', path: '/history', icon: History },
    { name: 'User Profile', path: '/profile', icon: User },
  ];

  const activeClass = "flex items-center gap-3.5 px-4 py-3 bg-brand-primary/10 dark:bg-brand-accent/15 text-brand-primary dark:text-brand-accent font-semibold rounded-btn border-l-4 border-brand-primary dark:border-brand-accent transition-all";
  const inactiveClass = "flex items-center gap-3.5 px-4 py-3 text-text-body hover:text-brand-primary dark:text-text-disabled dark:hover:text-dark-text hover:bg-bg-sec dark:hover:bg-dark-card/50 rounded-btn transition-all";

  const toggleMobileSidebar = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  return (
    <>
      {/* Mobile Top Navbar */}
      <div className="lg:hidden flex items-center justify-between px-6 h-16 bg-slate-100 dark:bg-dark-card border-b border-slate-200 dark:border-dark-border sticky top-0 z-40 w-full shadow-sm">
        <NavLink to="/" className="flex items-center gap-2">
          <ShieldCheck className="h-6 w-6 text-brand-primary dark:text-brand-accent" />
          <span className="font-bold text-text-heading dark:text-dark-text">VeriFact AI</span>
        </NavLink>
        <button
          onClick={toggleMobileSidebar}
          className="p-2.5 border border-slate-200 dark:border-dark-border text-text-muted dark:text-text-disabled rounded-btn"
        >
          {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Sidebar Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-100 dark:bg-dark-card border-r border-slate-200 dark:border-dark-border flex flex-col justify-between py-6 px-4 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:h-screen ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-8">
          {/* Logo */}
          <NavLink to="/" className="hidden lg:flex items-center gap-2.5 px-3">
            <div className="bg-brand-primary/10 p-2 rounded-xl dark:bg-brand-accent/15">
              <ShieldCheck className="h-6 w-6 text-brand-primary dark:text-brand-accent" />
            </div>
            <span className="text-xl font-bold tracking-tight text-text-heading dark:text-dark-text">
              VeriFact<span className="text-brand-primary dark:text-brand-accent">AI</span>
            </span>
          </NavLink>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMobileOpen(false)}
                  className={location.pathname === item.path ? activeClass : inactiveClass}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Footer Profile Block */}
        <div className="flex flex-col gap-4 border-t border-border-light dark:border-dark-border pt-6 mt-6">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="flex items-center justify-between w-full px-4 py-2.5 border border-border-light dark:border-dark-border rounded-btn text-text-muted dark:text-text-disabled hover:bg-bg-sec dark:hover:bg-dark-card/50 transition-all cursor-pointer"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            <div className="flex flex-col items-start text-left">
              <span className="text-xs font-bold text-text-heading dark:text-dark-text">Appearance</span>
              <span className="text-[10px] text-text-muted dark:text-text-disabled capitalize">{theme} Mode Active</span>
            </div>
            {theme === 'dark' ? <Sun className="h-4.5 w-4.5 text-yellow-500" /> : <Moon className="h-4.5 w-4.5 text-indigo-500" />}
          </button>

          {/* Profile Card */}
          <div className="flex items-center gap-3 px-3 py-1">
            {profile?.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt="Profile"
                className="h-10 w-10 rounded-full object-cover border border-brand-primary/20 shrink-0"
              />
            ) : (
              <div className="h-10 w-10 bg-brand-primary text-white rounded-full flex items-center justify-center font-bold text-md border border-brand-primary/20 shrink-0">
                {profile?.full_name ? profile.full_name[0].toUpperCase() : user?.email ? user.email[0].toUpperCase() : 'U'}
              </div>
            )}
            <div className="flex flex-col truncate">
              <span className="text-[14px] font-semibold text-text-heading dark:text-dark-text truncate">
                {profile?.full_name || 'User'}
              </span>
              <span className="text-[11px] text-text-muted dark:text-text-disabled truncate">
                {user?.email || ''}
              </span>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-2.5 bg-status-fake/10 text-status-fake rounded-btn hover:bg-status-fake/20 font-semibold transition-all text-sm"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Backdrop for mobile */}
      {isMobileOpen && (
        <div
          onClick={toggleMobileSidebar}
          className="fixed inset-0 z-30 bg-black/35 backdrop-blur-sm lg:hidden"
        />
      )}
    </>
  );
};

export default Sidebar;
