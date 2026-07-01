import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Brain, ShieldAlert, Link as LinkIcon, BarChart3, Database, ShieldCheck, Newspaper, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-bg-main dark:bg-dark-bg text-text-body dark:text-dark-text transition-colors duration-300 relative">
      {/* Background Motion Video */}
      <div className="absolute top-0 left-0 w-full h-[100vh] z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-[0.14] dark:opacity-[0.12] filter brightness-[0.55] dark:brightness-[0.95] contrast-[1.2] dark:contrast-100 transition-all duration-300"
        >
          <source src="/bg-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-main dark:to-dark-bg pointer-events-none" />
      </div>

      <Navbar />

      {/* Hero Section */}
      <section className="relative px-6 md:px-12 py-16 md:py-28 max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center overflow-hidden z-10">
        {/* Decorative Background Glows */}
        <div className="absolute top-1/4 left-1/10 h-72 w-72 bg-brand-accent/10 dark:bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/10 h-96 w-96 bg-brand-primary/10 dark:bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

        {/* Hero Left Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left gap-6 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-primary/10 dark:bg-brand-accent/15 border border-brand-primary/20 dark:border-brand-accent/30 rounded-full text-brand-primary dark:text-brand-accent font-semibold text-sm">
            <Brain className="h-4.5 w-4.5" />
            <span>Next-Gen Machine Learning Verification</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-[54px] leading-[1.1] font-extrabold text-text-heading dark:text-dark-text tracking-tight font-sans">
            Detect <span className="text-brand-primary dark:text-brand-accent">Fake News</span> Instantly with AI
          </h1>

          <p className="text-lg md:text-[20px] text-text-muted dark:text-text-disabled leading-relaxed max-w-xl font-normal">
            Use Machine Learning to verify news articles and URLs with confidence scores in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mt-4">
            <Link
              to="/detect"
              className="px-8 py-4 bg-brand-primary hover:bg-brand-hover text-white text-[16px] font-semibold rounded-btn shadow-glowPrimary hover:-translate-y-0.5 transition-all text-center flex items-center justify-center gap-2"
            >
              <span>Detect News</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </Link>
            <Link
              to="/check-link"
              className="px-8 py-4 bg-white dark:bg-dark-card border border-brand-primary dark:border-dark-border text-brand-primary dark:text-brand-accent text-[16px] font-semibold rounded-btn hover:bg-bg-sec dark:hover:bg-dark-border hover:-translate-y-0.5 transition-all text-center"
            >
            <b>Check News Link</b>
            </Link>
          </div>
        </div>

        {/* Hero Right Visuals */}
        <div className="lg:col-span-5 flex justify-center items-center relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
          {/* Glassmorphic Mockup Container */}
          <div className="relative w-full max-w-[420px] aspect-square rounded-[36px] bg-gradient-to-tr from-brand-primary/10 to-brand-accent/15 dark:from-brand-primary/20 dark:to-brand-accent/20 border border-white/20 p-8 flex items-center justify-center shadow-xl">
            {/* Inner Dashboard Card */}
            <div className="w-full h-full bg-white/70 dark:bg-dark-card/75 border border-white/30 dark:border-dark-border/40 backdrop-blur-md rounded-[28px] shadow-2xl p-6 relative overflow-hidden flex flex-col justify-between">
              
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-borderLight dark:border-dark-border/60 pb-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-red-500 rounded-full" />
                  <div className="h-3 w-3 bg-yellow-500 rounded-full" />
                  <div className="h-3 w-3 bg-green-500 rounded-full" />
                </div>
                <div className="px-3 py-1 bg-brand-primary/15 rounded-full text-brand-primary text-xs font-semibold">
                  Scanner Active
                </div>
              </div>

              {/* Card Center: Brain Scan Animation */}
              <div className="flex flex-col items-center justify-center my-6 relative py-4">
                <div className="relative flex items-center justify-center">
                  {/* Glowing Radar rings */}
                  <div className="absolute h-36 w-36 rounded-full border border-brand-accent/30 dark:border-brand-accent/20 animate-ping" style={{ animationDuration: '3s' }} />
                  <div className="absolute h-24 w-24 rounded-full border-2 border-brand-primary/20 dark:border-brand-primary/10 animate-pulse" />
                  
                  {/* Central Icon */}
                  <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-brand-primary to-brand-accent flex items-center justify-center shadow-lg relative z-10">
                    <Brain className="h-9 w-9 text-white animate-pulse" />
                  </div>
                </div>
                <span className="mt-5 font-semibold text-text-heading dark:text-dark-text tracking-wider uppercase text-xs">Analyzing Semantic Graph</span>
              </div>

              {/* Card Footer: Veracity Report Mockup */}
              <div className="flex items-center justify-between bg-status-real/10 border border-status-real/20 rounded-2xl p-3.5 mt-auto">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-status-real" />
                  <div className="flex flex-col text-left">
                    <span className="text-[12px] font-bold text-status-real tracking-wide uppercase">Factual Match</span>
                    <span className="text-[10px] text-text-muted dark:text-slate-400">Analysis verified via CNN graph</span>
                  </div>
                </div>
                <span className="text-lg font-bold text-status-real">98.4%</span>
              </div>
            </div>

            {/* Floating Card 1: Score Badge */}
            <div className="absolute top-8 -left-10 bg-white/95 dark:bg-dark-card/90 border border-borderLight dark:border-dark-border px-4.5 py-3 rounded-2xl shadow-xl flex items-center gap-3 spring-hover">
              <div className="h-9 w-9 bg-status-fake/10 rounded-xl flex items-center justify-center">
                <ShieldAlert className="h-5 w-5 text-status-fake" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-bold text-text-muted dark:text-slate-400 uppercase tracking-wider">Veracity Risk</span>
                <span className="text-sm font-bold text-status-fake">High Probability Fake</span>
              </div>
            </div>

            {/* Floating Card 2: Chart Line */}
            <div className="absolute -bottom-6 -right-6 bg-white/95 dark:bg-dark-card/90 border border-borderLight dark:border-dark-border p-4.5 rounded-2xl shadow-xl flex items-center gap-3.5 spring-hover">
              <BarChart3 className="h-5 w-5 text-brand-primary dark:text-brand-accent" />
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-bold text-text-muted dark:text-slate-400 uppercase tracking-wider">Processed Logs</span>
                <span className="text-md font-bold text-text-heading dark:text-dark-text">14,283 Logs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards Grid Section */}
      <section className="px-6 md:px-12 py-20 max-w-[1280px] mx-auto w-full border-t border-borderLight dark:border-dark-border/60">
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
          <h2 className="text-3xl font-extrabold text-text-heading dark:text-dark-text">
            Enterprise-Grade Detection Suite
          </h2>
          <p className="text-[16px] text-text-muted dark:text-text-disabled">
            Everything you need to combat false reporting, verify reference sources, and audit historical prediction logs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: AI Detection */}
          <div className="glass-panel p-6 flex flex-col items-start text-left gap-4 spring-hover group hover:border-brand-primary/45 dark:hover:border-brand-accent/45">
            <div className="bg-brand-primary/10 dark:bg-brand-accent/15 group-hover:bg-brand-primary dark:group-hover:bg-brand-accent p-3 rounded-2xl text-brand-primary dark:text-brand-accent group-hover:text-white transition-all duration-300">
              <Brain className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-text-heading dark:text-dark-text">🤖 AI Detection</h3>
            <p className="text-[14px] text-text-muted dark:text-text-disabled leading-relaxed">
              Clinical text evaluation powered by an advanced scikit-learn model, checking capitalization, sentiment, and emotional buzzwords.
            </p>
          </div>

          {/* Card 2: URL Checker */}
          <div className="glass-panel p-6 flex flex-col items-start text-left gap-4 spring-hover group hover:border-brand-primary/45 dark:hover:border-brand-accent/45">
            <div className="bg-brand-primary/10 dark:bg-brand-accent/15 group-hover:bg-brand-primary dark:group-hover:bg-brand-accent p-3 rounded-2xl text-brand-primary dark:text-brand-accent group-hover:text-white transition-all duration-300">
              <LinkIcon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-text-heading dark:text-dark-text">🔗 URL Checker</h3>
            <p className="text-[14px] text-text-muted dark:text-text-disabled leading-relaxed">
              Analyze site domain history, check hosting graphs, look up registration age, and evaluate the author profile for verified credentials.
            </p>
          </div>

          {/* Card 3: Dashboard */}
          <div className="glass-panel p-6 flex flex-col items-start text-left gap-4 spring-hover group hover:border-brand-primary/45 dark:hover:border-brand-accent/45">
            <div className="bg-brand-primary/10 dark:bg-brand-accent/15 group-hover:bg-brand-primary dark:group-hover:bg-brand-accent p-3 rounded-2xl text-brand-primary dark:text-brand-accent group-hover:text-white transition-all duration-300">
              <BarChart3 className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-text-heading dark:text-dark-text">📊 Analytics Dashboard</h3>
            <p className="text-[14px] text-text-muted dark:text-text-disabled leading-relaxed">
              Track global statistics, explore visual graphs of weekly processing metrics, and check the ratio of factual versus deceptive articles.
            </p>
          </div>

          {/* Card 4: History */}
          <div className="glass-panel p-6 flex flex-col items-start text-left gap-4 spring-hover group hover:border-brand-primary/45 dark:hover:border-brand-accent/45">
            <div className="bg-brand-primary/10 dark:bg-brand-accent/15 group-hover:bg-brand-primary dark:group-hover:bg-brand-accent p-3 rounded-2xl text-brand-primary dark:text-brand-accent group-hover:text-white transition-all duration-300">
              <Database className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-text-heading dark:text-dark-text">📁 Prediction History</h3>
            <p className="text-[14px] text-text-muted dark:text-text-disabled leading-relaxed">
              Maintain structured execution history logs, search results by key content, apply filters, and download logs in CSV spreadsheet format.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 md:px-12 py-20 bg-bg-sec dark:bg-dark-card/50 border-t border-borderLight dark:border-dark-border/60">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* About Left */}
          <div className="flex flex-col text-left gap-6">
            <span className="text-brand-primary dark:text-brand-accent font-bold uppercase tracking-wider text-xs">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-text-heading dark:text-dark-text leading-tight">
              A Factual Audit Rooted in Machine Learning
            </h2>
            <p className="text-[16px] text-text-muted dark:text-text-disabled leading-relaxed">
              VeriFact AI employs a combined algorithmic model: a pre-trained scikit-learn classifier that analyses lexical and syntactic structures, cross-referenced with dynamic heuristic trackers.
            </p>
            <p className="text-[16px] text-text-muted dark:text-text-disabled leading-relaxed">
              Every request is logged to a secure Postgres database via Supabase. We verify author credentials, cross-examine hosting network subnets, and check domain registers to evaluate publisher accountability transparently.
            </p>
            
            <div className="flex items-center gap-6 mt-2">
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-brand-primary dark:text-brand-accent">99.4%</span>
                <span className="text-[12px] text-text-muted dark:text-text-disabled font-medium uppercase mt-1">Algorithm Precision</span>
              </div>
              <div className="h-10 w-px bg-slate-300 dark:bg-slate-700" />
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-brand-primary dark:text-brand-accent">&lt; 1.5s</span>
                <span className="text-[12px] text-text-muted dark:text-text-disabled font-medium uppercase mt-1">Verification Time</span>
              </div>
            </div>
          </div>

          {/* About Right (Visual Process Layout) */}
          <div className="flex flex-col gap-4">
            <div className="glass-panel p-5 bg-white dark:bg-dark-card border border-borderLight dark:border-dark-border/70 flex items-start gap-4 text-left">
              <div className="h-10 w-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
                <Newspaper className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-text-heading dark:text-dark-text text-md mb-1">1. Submit Article Content</h4>
                <p className="text-[13px] text-text-muted dark:text-text-disabled leading-normal">
                  Paste the news text body or submit the URL. The content is extracted, cleaned, and vectorized instantly.
                </p>
              </div>
            </div>

            <div className="glass-panel p-5 bg-white dark:bg-dark-card border border-borderLight dark:border-dark-border/70 flex items-start gap-4 text-left">
              <div className="h-10 w-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
                <Brain className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-text-heading dark:text-dark-text text-md mb-1">2. Core NLP Feature Vectoring</h4>
                <p className="text-[13px] text-text-muted dark:text-text-disabled leading-normal">
                  The Flask backend runs the text through the scikit-learn model, scanning for clickbait triggers, excessive exclamation rates, and syntactic signatures.
                </p>
              </div>
            </div>

            <div className="glass-panel p-5 bg-white dark:bg-dark-card border border-borderLight dark:border-dark-border/70 flex items-start gap-4 text-left">
              <div className="h-10 w-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-text-heading dark:text-dark-text text-md mb-1">3. Veracity Logging & DB Sync</h4>
                <p className="text-[13px] text-text-muted dark:text-text-disabled leading-normal">
                  Results are synced directly to Supabase logs, calculating the confidence score, risk indicator, and detailed domain metrics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
