import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { Link2, Sparkles, AlertTriangle, ShieldCheck, ShieldAlert, Globe, Calendar, User, Network, Shield } from 'lucide-react';

const API_BASE = 'http://127.0.0.1:5000/api';

const UrlChecker = () => {
  const { user, logFeatureUsage } = useAuth();
  
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleClear = () => {
    setUrl('');
    setResult(null);
    setError('');
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError('');
    
    const urlTrimmed = url.trim();
    if (!urlTrimmed) return;

    if (!urlTrimmed.startsWith('http://') && !urlTrimmed.startsWith('https://')) {
      setError('Please enter a valid URL starting with http:// or https://');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      await logFeatureUsage('url_analysis');
      const response = await fetch(`${API_BASE}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'url', value: urlTrimmed, userId: user?.id })
      });

      if (!response.ok) throw new Error("API analysis failed");
      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('Connection error to analysis backend. Ensure your Flask server is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'good': return 'text-status-real bg-status-real/10 border-status-real/20';
      case 'warning': return 'text-status-warning bg-status-warning/10 border-status-warning/20';
      case 'bad':
      default: return 'text-status-fake bg-status-fake/10 border-status-fake/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'good': return <ShieldCheck className="h-4.5 w-4.5" />;
      case 'warning': return <AlertTriangle className="h-4.5 w-4.5" />;
      case 'bad':
      default: return <ShieldAlert className="h-4.5 w-4.5" />;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-bg-main dark:bg-dark-bg transition-colors duration-300">
      <Sidebar />

      {/* Main Workspace */}
      <main className="flex-1 p-6 md:p-10 max-w-[1280px] mx-auto w-full flex flex-col gap-8 overflow-y-auto">
        
        {/* Page Header */}
        <div className="text-left flex flex-col gap-1.5 pb-4 border-b border-borderLight dark:border-dark-border">
          <h1 className="text-2xl md:text-3xl font-extrabold text-text-heading dark:text-dark-text tracking-tight">
            News Link Checker
          </h1>
          <p className="text-text-muted dark:text-text-disabled text-sm">
            Input reference URLs below to evaluate the domain rating, publisher scores, and content validity.
          </p>
        </div>

        <section className="flex flex-col gap-8">
          
          {/* Input Panel */}
          <div className="w-full">
            <div className="glass-panel p-6 text-left relative">
              <span className="text-xs font-semibold text-text-heading dark:text-dark-text tracking-wide uppercase block mb-3">Audit Domain Endpoint</span>
              <form onSubmit={handleAnalyze} className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Link2 className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-muted dark:text-text-disabled" />
                  <input
                    type="url"
                    placeholder="https://example.com/article-path..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-bg-sec dark:bg-dark-card border border-borderLight dark:border-dark-border rounded-input text-sm text-text-body dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-primary/50 dark:focus:ring-brand-accent/50 focus:bg-white dark:focus:bg-dark-bg transition-all"
                    required
                  />
                </div>
                <div className="flex items-center gap-3">
                  {result && (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="px-5 py-3 bg-bg-sec hover:bg-borderLight dark:bg-dark-card dark:hover:bg-dark-border border border-borderLight dark:border-dark-border rounded-btn text-text-body dark:text-dark-text font-semibold transition-all text-sm whitespace-nowrap"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={loading || !url}
                    className="px-6 py-3 bg-brand-primary hover:bg-brand-hover disabled:opacity-50 text-white rounded-btn font-semibold flex items-center gap-2 shadow-glowPrimary transition-all text-sm whitespace-nowrap"
                  >
                    {loading ? (
                      <span className="animate-spin rounded-full h-4.5 w-4.5 border-2 border-white border-t-transparent" />
                    ) : (
                      <Sparkles className="h-4.5 w-4.5" />
                    )}
                    <span>{loading ? 'Auditing Link...' : 'Analyze URL'}</span>
                  </button>
                </div>
              </form>

              {error && (
                <div className="bg-status-fake/10 border border-status-fake/25 text-status-fake text-[13px] py-3 px-4 rounded-btn font-medium text-left mt-4 animate-fade-in">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Loader Placeholder */}
          {loading && (
            <div className="glass-panel p-16 flex flex-col items-center justify-center text-center gap-6 animate-pulse">
              <div className="relative flex items-center justify-center">
                <div className="animate-spin rounded-full h-20 w-20 border-t-2 border-b-2 border-brand-primary" />
                <Globe className="absolute text-brand-accent h-6 w-6 animate-spin" style={{ animationDuration: '4s' }} />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-[13px] font-bold text-text-heading dark:text-dark-text tracking-wider uppercase">Querying DNS Records</span>
                <span className="text-[11px] text-text-muted dark:text-text-disabled">Running domain age checks, publisher lookup, and hosting CDN metrics...</span>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!result && !loading && (
            <div className="glass-panel p-16 flex flex-col items-center justify-center text-center gap-4">
              <div className="h-16 w-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary">
                <Link2 className="h-8 w-8 text-brand-primary dark:text-brand-accent" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-md font-bold text-text-heading dark:text-dark-text uppercase tracking-wider text-xs">Waiting for URL</h3>
                <p className="text-xs text-text-muted dark:text-text-disabled max-w-[320px] leading-relaxed mt-1">
                  Submit a live article web URL to cross-examine publisher registry, domain registration lifespans, and text authenticity ratings.
                </p>
              </div>
            </div>
          )}

          {/* Analysis Result Pane */}
          {result && !loading && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-slide-up">
              
              {/* Left Column: Metadata Preview & Indicators */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                
                {/* Meta Preview Card */}
                <div className="glass-panel p-6 flex flex-col gap-4 text-left border-l-4 border-brand-primary">
                  <div className="flex items-center gap-2 text-brand-primary text-xs font-bold uppercase tracking-wider">
                    <Globe className="h-4 w-4" />
                    <span>{result.details?.domain || 'unknown-source.org'}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold text-text-heading dark:text-dark-text leading-snug">
                      {result.details?.preview_title || result.title}
                    </h3>
                    <p className="text-[13px] text-text-muted dark:text-text-disabled leading-relaxed">
                      {result.details?.preview_desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] text-text-muted dark:text-text-disabled border-t border-borderLight dark:border-dark-border pt-4">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{result.details?.preview_date || 'June 30, 2026'}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5" />
                      <span>Audited by AI</span>
                    </div>
                  </div>
                </div>

                {/* Domain Trust Breakdown Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                  {/* Domain Age */}
                  <div className="glass-panel p-5 flex flex-col gap-3">
                    <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider">
                      <span className={`p-1.5 rounded-lg border ${getStatusColor(result.details?.ind_domain_age?.status)}`}>
                        {getStatusIcon(result.details?.ind_domain_age?.status)}
                      </span>
                      <span className="text-text-heading dark:text-dark-text">Domain Age</span>
                    </div>
                    <p className="text-[12px] text-text-muted dark:text-text-disabled leading-relaxed">
                      {result.details?.ind_domain_age?.desc}
                    </p>
                  </div>

                  {/* Author Identity */}
                  <div className="glass-panel p-5 flex flex-col gap-3">
                    <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider">
                      <span className={`p-1.5 rounded-lg border ${getStatusColor(result.details?.ind_author?.status)}`}>
                        {getStatusIcon(result.details?.ind_author?.status)}
                      </span>
                      <span className="text-text-heading dark:text-dark-text">Author Credentials</span>
                    </div>
                    <p className="text-[12px] text-text-muted dark:text-text-disabled leading-relaxed">
                      {result.details?.ind_author?.desc}
                    </p>
                  </div>

                  {/* Network Graph */}
                  <div className="glass-panel p-5 flex flex-col gap-3">
                    <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider">
                      <span className={`p-1.5 rounded-lg border ${getStatusColor(result.details?.ind_network?.status)}`}>
                        {getStatusIcon(result.details?.ind_network?.status)}
                      </span>
                      <span className="text-text-heading dark:text-dark-text">Network Graph</span>
                    </div>
                    <p className="text-[12px] text-text-muted dark:text-text-disabled leading-relaxed">
                      {result.details?.ind_network?.desc}
                    </p>
                  </div>
                </div>

              </div>

              {/* Right Column: Verdict Report & Risk Card */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                
                {/* Audit Verdict Card */}
                <div className={`glass-panel p-6 flex flex-col gap-5 text-left ${result.prediction === 'Deceptive' ? 'border-t-4 border-status-fake' : 'border-t-4 border-status-real'}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-text-heading dark:text-dark-text tracking-wide uppercase">Veracity Score</span>
                    <span className={`px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${
                      result.prediction === 'Authentic' ? 'bg-status-real/10 text-status-real border-status-real/20' : 'bg-status-fake/10 text-status-fake border-status-fake/20'
                    }`}>
                      {result.prediction === 'Authentic' ? 'Factual Source' : 'Suspect Source'}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className={`text-5xl font-extrabold ${result.prediction === 'Authentic' ? 'text-status-real' : 'text-status-fake'}`}>
                      {result.confidence}%
                    </span>
                    <span className="text-text-muted dark:text-text-disabled text-xs font-semibold">credibility match</span>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="w-full h-3 bg-bg-sec dark:bg-dark-card rounded-full overflow-hidden border border-borderLight dark:border-dark-border">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ease-out ${
                        result.prediction === 'Authentic' ? 'predict-success-grad' : 'predict-fake-grad'
                      }`}
                      style={{ width: `${result.confidence}%` }}
                    />
                  </div>

                  <p className="text-xs text-text-muted dark:text-text-disabled leading-relaxed">
                    {result.prediction === 'Authentic'
                      ? 'Linguistic content matching verified facts. High network index reputation.'
                      : 'Linguistic patterns suggest clickbait headers, low-trust server clustering, or extreme propaganda.'}
                  </p>
                </div>

                {/* Risk Level Badge */}
                <div className="glass-panel p-6 flex flex-col text-left gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${
                      result.prediction === 'Authentic' ? 'bg-status-real/15 text-status-real' : 'bg-status-fake/15 text-status-fake'
                    }`}>
                      <Shield className="h-5 w-5 animate-pulse" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-text-muted dark:text-text-disabled uppercase">Risk Appraisal</span>
                      <span className={`text-md font-bold ${result.prediction === 'Authentic' ? 'text-status-real' : 'text-status-fake'}`}>
                        {result.risk_level}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-text-muted dark:text-text-disabled leading-relaxed">
                    {result.prediction === 'Authentic'
                      ? 'This article is fully safe to cite, print, or distribute as verified source material.'
                      : 'Sharing this content may spread harmful misinformation. Restrict propagation.'}
                  </p>
                </div>

              </div>

            </div>
          )}

        </section>
      </main>
    </div>
  );
};

export default UrlChecker;
