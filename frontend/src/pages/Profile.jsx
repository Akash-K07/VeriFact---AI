import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';
import { 
  User, Calendar, Database, ShieldCheck, Mail, Save, LogOut, 
  Camera, FileText, Globe, RefreshCw, BarChart2, CheckCircle2, AlertOctagon 
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const API_BASE = 'http://127.0.0.1:5000/api';

const Profile = () => {
  const { user, profile, fetchProfile, signOut, logFeatureUsage } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [logs, setLogs] = useState([]);
  
  // Stats
  const [stats, setStats] = useState({
    joined: 'June 2026',
    predictionsCount: 0,
    authenticCount: 0,
    deceptiveCount: 0,
    ambiguousCount: 0,
    textCount: 0,
    urlCount: 0,
    avgConfidence: 0
  });

  const [usageStats, setUsageStats] = useState({
    textDetector: 0,
    urlChecker: 0,
    dashboard: 0,
    history: 0,
    total: 0
  });

  useEffect(() => {
    logFeatureUsage('profile_view');
    if (profile?.full_name) {
      setFullName(profile.full_name);
    }
    fetchProfileStats();
  }, [profile]);

  const fetchProfileStats = async () => {
    if (!user) return;
    
    // 1. Joined Date
    const userDate = new Date(user.created_at);
    const joinedStr = !isNaN(userDate.getTime())
      ? userDate.toLocaleDateString([], { month: 'long', year: 'numeric' })
      : 'June 2026';

    let historyList = [];
    try {
      const response = await fetch(`${API_BASE}/history?userId=${user?.id}`);
      if (response.ok) {
        historyList = await response.json();
      }
    } catch (e) {
      console.error(e);
      // fallback direct db query
      try {
        const { data, error } = await supabase
          .from('veracity_logs')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });
        if (!error && data) historyList = data;
      } catch (dbErr) {
        console.error(dbErr);
      }
    }

    const count = historyList.length;
    const authentic = historyList.filter(item => item.prediction === 'Authentic').length;
    const deceptive = historyList.filter(item => item.prediction === 'Deceptive').length;
    const ambiguous = historyList.filter(item => item.prediction === 'Ambiguous').length;
    const textCount = historyList.filter(item => item.type === 'text').length;
    const urlCount = historyList.filter(item => item.type === 'url').length;
    
    const totalConfidence = historyList.reduce((sum, item) => sum + (item.confidence || 0), 0);
    const avgConfidence = count > 0 ? Math.round(totalConfidence / count) : 0;

    setLogs(historyList.slice(0, 10)); // Keep last 10 audits
    setStats({
      joined: joinedStr,
      predictionsCount: count,
      authenticCount: authentic,
      deceptiveCount: deceptive,
      ambiguousCount: ambiguous,
      textCount,
      urlCount,
      avgConfidence
    });

    // 2. Fetch Feature Usage Stats
    let textDetector = 0;
    let urlChecker = 0;
    let dashboard = 0;
    let history = 0;
    let totalUsage = 0;

    try {
      const { data: usageData, error: usageError } = await supabase
        .from('feature_usage')
        .select('feature_name')
        .eq('user_id', user.id);
      
      if (!usageError && usageData) {
        totalUsage = usageData.length;
        textDetector = usageData.filter(item => 
          item.feature_name === 'text_analysis' || 
          item.feature_name === 'text_detector' || 
          item.feature_name === 'fake_news_detection'
        ).length;
        urlChecker = usageData.filter(item => 
          item.feature_name === 'url_analysis' || 
          item.feature_name === 'url_checker' || 
          item.feature_name === 'link_checker'
        ).length;
        dashboard = usageData.filter(item => item.feature_name === 'dashboard_view').length;
        history = usageData.filter(item => item.feature_name === 'history_view').length;
      }
    } catch (e) {
      console.error("Failed to load feature usage:", e);
    }

    setUsageStats({
      textDetector,
      urlChecker,
      dashboard,
      history,
      total: totalUsage
    });
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 300 * 1024) {
      setMessage({ text: "Image is too large. Please select an avatar smaller than 300KB.", type: "error" });
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const base64Data = reader.result;
      
      try {
        setSaving(true);
        setMessage({ text: '', type: '' });
        const { error } = await supabase
          .from('profiles')
          .update({
            avatar_url: base64Data,
            updated_at: new Date().toISOString()
          })
          .eq('id', user.id);
        
        if (error) throw error;
        
        await fetchProfile(user.id);
        setMessage({ text: 'Profile photo updated successfully!', type: 'success' });
      } catch (err) {
        console.error(err);
        setMessage({ text: 'Failed to upload profile photo.', type: 'error' });
      } finally {
        setSaving(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    if (!fullName.trim()) {
      setMessage({ text: 'Full Name cannot be empty.', type: 'error' });
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: fullName.trim(),
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);

      if (error) throw error;
      
      await fetchProfile(user.id);
      setMessage({ text: 'Profile updated successfully!', type: 'success' });
    } catch (err) {
      console.error(err);
      setMessage({ text: err.message || 'Failed to update profile.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-bg-main dark:bg-dark-bg transition-colors duration-300">
      <Sidebar />

      {/* Main Workspace */}
      <main className="flex-1 p-6 md:p-10 max-w-[1280px] mx-auto w-full flex flex-col gap-8 overflow-y-auto">
        
        {/* Page Header */}
        <div className="text-left flex flex-col gap-1.5 pb-4 border-b border-border-light dark:border-dark-border">
          <h1 className="text-2xl md:text-3xl font-extrabold text-text-heading dark:text-dark-text tracking-tight">
            User Profile
          </h1>
          <p className="text-text-muted dark:text-text-disabled text-sm">
            Update your account details and review your personal audit analytics.
          </p>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Avatar & Profile stats */}
          <div className="lg:col-span-4 flex flex-col gap-6 text-left">
            <div className="glass-panel p-6 flex flex-col items-center justify-center text-center gap-4 relative">
              {/* Profile Photo Uploader Trigger */}
              <div 
                className="relative group cursor-pointer h-24 w-24 rounded-full overflow-hidden border-2 border-white dark:border-dark-border shadow-lg transition-all hover:scale-102"
                onClick={() => document.getElementById('avatar-upload').click()}
                title="Click to change profile picture"
              >
                {profile?.avatar_url ? (
                  <img 
                    src={profile.avatar_url} 
                    alt={profile.full_name || 'Avatar'} 
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-tr from-brand-primary to-brand-secondary text-white flex items-center justify-center font-extrabold text-3xl">
                    {profile?.full_name ? profile.full_name[0].toUpperCase() : user?.email ? user.email[0].toUpperCase() : 'U'}
                  </div>
                )}
                {/* Camera Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity duration-200">
                  <Camera className="h-5 w-5 mb-0.5" />
                  <span className="text-[9px] font-bold uppercase tracking-wider">Change</span>
                </div>
              </div>

              {/* Hidden file input */}
              <input 
                type="file" 
                id="avatar-upload" 
                accept="image/*" 
                onChange={handleAvatarChange} 
                className="hidden" 
              />

              <div className="flex flex-col gap-1">
                <h2 className="text-xl font-bold text-text-heading dark:text-dark-text">
                  {profile?.full_name || 'User'}
                </h2>
                <span className="text-[13px] text-text-muted dark:text-text-disabled">
                  {user?.email}
                </span>
              </div>
            </div>

            {/* Profile Stats List */}
            <div className="glass-panel p-6 flex flex-col gap-5">
              <span className="text-xs font-bold text-text-heading dark:text-dark-text tracking-wider uppercase">Account Summary</span>
              
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-brand-primary/10 text-brand-primary dark:bg-brand-primary/15">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase">Member Since</span>
                    <span className="text-[13px] font-semibold text-text-heading dark:text-dark-text">{stats.joined}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-brand-secondary/10 text-brand-secondary dark:bg-brand-secondary/15">
                    <Database className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase">Audits Logged</span>
                    <span className="text-[13px] font-semibold text-text-heading dark:text-dark-text">{stats.predictionsCount} predictions</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-status-real/10 text-status-real dark:bg-status-real/15">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase">System Security</span>
                    <span className="text-[13px] font-semibold text-status-real">SSL Encryption</span>
                  </div>
                </div>
              </div>
            </div>

            {/* User Usage Features Card */}
            <div className="glass-panel p-6 flex flex-col gap-5">
              <span className="text-xs font-bold text-text-heading dark:text-dark-text tracking-wider uppercase flex items-center gap-2">
                <Database className="h-4.5 w-4.5 text-brand-primary dark:text-brand-accent" />
                User Usage Features
              </span>
              
              <div className="flex flex-col gap-4">
                {/* Feature 1: Fake News Classifier */}
                <div className="flex flex-col gap-1.5 text-left">
                  <div className="flex items-center justify-between text-xs font-semibold text-text-heading dark:text-dark-text">
                    <span className="flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-brand-primary" />
                      Fake News Text Classifier
                    </span>
                    <span>{usageStats.textDetector} audits</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-brand-primary h-full rounded-full transition-all duration-500" 
                      style={{ width: `${Math.min(100, (usageStats.textDetector / (usageStats.total || 1)) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Feature 2: URL Checker */}
                <div className="flex flex-col gap-1.5 text-left">
                  <div className="flex items-center justify-between text-xs font-semibold text-text-heading dark:text-dark-text">
                    <span className="flex items-center gap-1.5">
                      <Globe className="h-3.5 w-3.5 text-brand-accent" />
                      News Link Verifier
                    </span>
                    <span>{usageStats.urlChecker} audits</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-brand-accent h-full rounded-full transition-all duration-500" 
                      style={{ width: `${Math.min(100, (usageStats.urlChecker / (usageStats.total || 1)) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Dashboard visits */}
                <div className="flex items-center justify-between text-xs font-semibold text-text-muted dark:text-text-disabled text-left">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-slate-400" />
                    Dashboard Visits
                  </span>
                  <span>{usageStats.dashboard} times</span>
                </div>

                {/* History views */}
                <div className="flex items-center justify-between text-xs font-semibold text-text-muted dark:text-text-disabled text-left">
                  <span className="flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5 text-slate-400" />
                    History Views
                  </span>
                  <span>{usageStats.history} times</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Update details, statistics, and search feed */}
          <div className="lg:col-span-8 flex flex-col gap-6 text-left">
            {/* Edit details form */}
            <div className="glass-panel p-6 flex flex-col gap-5">
              <span className="text-xs font-bold text-text-heading dark:text-dark-text tracking-wider uppercase">Edit Profile Metadata</span>

              {message.text && (
                <div className={`py-3.5 px-4 rounded-btn border text-[13px] font-medium leading-normal animate-fade-in ${
                  message.type === 'success'
                    ? 'bg-status-real/10 border-status-real/25 text-status-real'
                    : 'bg-status-fake/10 border-status-fake/25 text-status-fake'
                }`}>
                  {message.text}
                </div>
              )}

              <form onSubmit={handleUpdateProfile} className="flex flex-col gap-4">
                {/* Full Name input */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-text-heading dark:text-dark-text tracking-wide uppercase">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-muted dark:text-text-disabled" />
                    <input
                      type="text"
                      placeholder="Your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-bg-sec dark:bg-dark-card border border-border-light dark:border-dark-border rounded-input text-sm text-text-body dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-primary/50 dark:focus:ring-brand-accent/50 focus:bg-white dark:focus:bg-dark-bg transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Email (Disabled) */}
                <div className="flex flex-col gap-1.5 opacity-70">
                  <label className="text-[11px] font-semibold text-text-heading dark:text-dark-text tracking-wide uppercase">Email Address (Read-only)</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-muted dark:text-text-disabled" />
                    <input
                      type="email"
                      value={user?.email || ''}
                      disabled
                      className="w-full pl-11 pr-4 py-3 bg-bg-sec dark:bg-dark-card border border-border-light dark:border-dark-border rounded-input text-sm text-text-muted dark:text-text-disabled cursor-not-allowed"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2.5 bg-brand-primary hover:bg-brand-hover disabled:opacity-50 text-white rounded-btn font-semibold flex items-center gap-2 shadow-glowPrimary transition-all text-sm cursor-pointer"
                  >
                    {saving ? (
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    ) : (
                      <Save className="h-4.5 w-4.5" />
                    )}
                    <span>{saving ? 'Saving changes...' : 'Save Profile'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="px-5 py-2.5 bg-status-fake/10 hover:bg-status-fake/20 text-status-fake rounded-btn font-semibold flex items-center gap-2 transition-all text-sm cursor-pointer"
                  >
                    <LogOut className="h-4.5 w-4.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Audit & Search Statistics Card */}
            <div className="glass-panel p-6 flex flex-col gap-5">
              <span className="text-xs font-bold text-text-heading dark:text-dark-text tracking-wider uppercase flex items-center gap-2">
                <BarChart2 className="h-4.5 w-4.5 text-brand-primary dark:text-brand-accent" />
                Audit & Search Analytics
              </span>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-bg-sec dark:bg-dark-card/50 border border-border-light dark:border-dark-border rounded-2xl flex flex-col text-left gap-1">
                  <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase">Avg Accuracy</span>
                  <span className="text-2xl font-bold text-brand-primary dark:text-brand-accent">{stats.avgConfidence}%</span>
                </div>
                <div className="p-4 bg-bg-sec dark:bg-dark-card/50 border border-border-light dark:border-dark-border rounded-2xl flex flex-col text-left gap-1">
                  <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase">Factual checks</span>
                  <span className="text-2xl font-bold text-status-real">{stats.authenticCount}</span>
                </div>
                <div className="p-4 bg-bg-sec dark:bg-dark-card/50 border border-border-light dark:border-dark-border rounded-2xl flex flex-col text-left gap-1">
                  <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase">Deceptive checks</span>
                  <span className="text-2xl font-bold text-status-fake">{stats.deceptiveCount}</span>
                </div>
                <div className="p-4 bg-bg-sec dark:bg-dark-card/50 border border-border-light dark:border-dark-border rounded-2xl flex flex-col text-left gap-1">
                  <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase">Text vs Links</span>
                  <span className="text-md font-extrabold text-text-heading dark:text-dark-text mt-1">{stats.textCount}T / {stats.urlCount}L</span>
                </div>
              </div>
            </div>

            {/* What he searched / Audit History Feed Card */}
            <div className="glass-panel p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-text-heading dark:text-dark-text tracking-wider uppercase">Recent Searches & Claims Audited</span>
                <span className="text-[10px] text-text-muted dark:text-text-disabled font-semibold">Showing last 10 entries</span>
              </div>

              <div className="flex flex-col gap-3 max-h-96 overflow-y-auto pr-1">
                {logs.length === 0 ? (
                  <div className="py-8 text-center text-text-muted dark:text-text-disabled text-sm font-medium">
                    No recent claims or searches logged yet.
                  </div>
                ) : (
                  logs.map((log) => (
                    <div 
                      key={log.id} 
                      className="p-3.5 bg-bg-sec dark:bg-dark-card/30 border border-border-light dark:border-dark-border/60 rounded-xl flex items-center justify-between gap-4 hover:border-brand-primary/20 dark:hover:border-brand-accent/20 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`p-2 rounded-lg shrink-0 ${
                          log.type === 'url' 
                            ? 'bg-brand-accent/10 text-brand-accent' 
                            : 'bg-brand-primary/10 text-brand-primary'
                        }`}>
                          {log.type === 'url' ? <Globe className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                        </div>
                        <div className="flex flex-col text-left min-w-0">
                          <span className="text-xs font-bold text-text-heading dark:text-dark-text truncate">
                            {log.title || (log.type === 'url' ? 'URL Link Audit' : 'Text Content Audit')}
                          </span>
                          <span className="text-[10px] text-text-muted dark:text-text-disabled truncate max-w-md">
                            {log.input_value}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3 shrink-0">
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                          log.prediction === 'Authentic' 
                            ? 'bg-status-real/10 border-status-real/20 text-status-real' 
                            : log.prediction === 'Deceptive' 
                              ? 'bg-status-fake/10 border-status-fake/20 text-status-fake' 
                              : 'bg-status-warning/10 border-status-warning/20 text-status-warning'
                        }`}>
                          {log.prediction}
                        </span>
                        <span className="text-[9px] text-text-muted dark:text-text-disabled font-semibold hidden md:inline">
                          {new Date(log.created_at).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
              
              {logs.length > 0 && (
                <div className="text-center pt-2">
                  <Link 
                    to="/history" 
                    className="text-xs text-brand-primary hover:text-brand-hover dark:text-brand-accent dark:hover:text-brand-accent/80 font-bold transition-colors"
                  >
                    View All Predictions & Logs &rarr;
                  </Link>
                </div>
              )}
            </div>
          </div>

        </section>
      </main>
    </div>
  );
};

export default Profile;
