import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { Brain, Sparkles, ShieldCheck, AlertTriangle, HelpCircle, Trash2, ArrowRight } from 'lucide-react';

const API_BASE = 'http://127.0.0.1:5000/api';

const TextAnalysis = () => {
  const { user, logFeatureUsage } = useAuth();
  
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  const handleClear = () => {
    setText('');
    setResult(null);
    setError('');
  };

  const handleAnalyze = async () => {
    setError('');
    if (wordCount < 10) {
      setError('Please input at least 10 words to perform a clinical evaluation.');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      await logFeatureUsage('text_analysis');
      const response = await fetch(`${API_BASE}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'text', value: text, userId: user?.id })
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

  const getCircleStrokeDashOffset = (score) => {
    const circumference = 283; // 2 * pi * r (r=45)
    return circumference - (circumference * score) / 100;
  };

  const getVerdictStyles = (pred) => {
    switch (pred) {
      case 'Authentic':
        return {
          badge: 'bg-status-real/15 text-status-real border-status-real/30',
          circleColor: 'stroke-status-real',
          circleShadow: 'rgba(34, 197, 94, 0.4)',
          accentText: 'text-status-real',
          title: 'Authentic Article',
          description: 'This content shows optimal linguistic structure and aligns with verified sources.'
        };
      case 'Deceptive':
        return {
          badge: 'bg-status-fake/15 text-status-fake border-status-fake/30',
          circleColor: 'stroke-status-fake',
          circleShadow: 'rgba(239, 68, 68, 0.4)',
          accentText: 'text-status-fake',
          title: 'Deceptive Content Flagged',
          description: 'Suspicious linguistic structures and content flags verified by AI.'
        };
      case 'Ambiguous':
      default:
        return {
          badge: 'bg-status-warning/15 text-status-warning border-status-warning/30',
          circleColor: 'stroke-status-warning',
          circleShadow: 'rgba(245, 158, 11, 0.4)',
          accentText: 'text-status-warning',
          title: 'Ambiguous Content Indicators',
          description: 'Contains some objective elements combined with unverified assertions.'
        };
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
            Fake News Detection
          </h1>
          <p className="text-text-muted dark:text-text-disabled text-sm">
            Paste news articles or claim scripts below to perform deep NLP semantic analysis.
          </p>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Text Input Panel */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="glass-panel p-6 flex flex-col gap-4 text-left relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-text-heading dark:text-dark-text tracking-wide uppercase">Audit Workspace</span>
                <span className="text-[12px] text-text-muted dark:text-text-disabled font-medium">
                  {wordCount} words
                </span>
              </div>

              <textarea
                placeholder="Paste the news article here (minimum 10 words)..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={10}
                className="w-full p-4 bg-bg-sec dark:bg-dark-card border border-borderLight dark:border-dark-border rounded-input text-sm text-text-body dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-primary/50 dark:focus:ring-brand-accent/50 focus:bg-white dark:focus:bg-dark-bg transition-all resize-y leading-relaxed"
              />

              {error && (
                <div className="bg-status-fake/10 border border-status-fake/25 text-status-fake text-[13px] py-3 px-4 rounded-btn font-medium text-left">
                  {error}
                </div>
              )}

              {/* Action buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={handleClear}
                  className="px-5 py-2.5 bg-bg-sec hover:bg-borderLight dark:bg-dark-card dark:hover:bg-dark-border border border-borderLight dark:border-dark-border rounded-btn text-text-body dark:text-dark-text text-[14px] font-semibold flex items-center gap-2 transition-all"
                >
                  <Trash2 className="h-4.5 w-4.5" />
                  <span>Clear</span>
                </button>
                
                <button
                  onClick={handleAnalyze}
                  disabled={loading || wordCount === 0}
                  className="px-6 py-2.5 bg-brand-primary hover:bg-brand-hover disabled:opacity-50 text-white rounded-btn font-semibold flex items-center gap-2 shadow-glowPrimary transition-all text-[14px]"
                >
                  {loading ? (
                    <span className="animate-spin rounded-full h-4.5 w-4.5 border-2 border-white border-t-transparent" />
                  ) : (
                    <Brain className="h-4.5 w-4.5 animate-pulse" />
                  )}
                  <span>{loading ? 'Evaluating...' : 'Analyze Article'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Results Analysis Panel */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {!result && !loading && (
              <div className="glass-panel p-10 flex flex-col items-center justify-center text-center gap-4 min-h-[350px]">
                <div className="h-16 w-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary">
                  <Brain className="h-8 w-8 text-brand-primary dark:text-brand-accent animate-pulse" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-md font-bold text-text-heading dark:text-dark-text uppercase tracking-wider text-xs">Waiting for Content</h3>
                  <p className="text-xs text-text-muted dark:text-text-disabled max-w-[280px] leading-relaxed mt-1">
                    Once you submit news content, the NLP evaluation models will render risk assessments here.
                  </p>
                </div>
              </div>
            )}

            {loading && (
              <div className="glass-panel p-10 flex flex-col items-center justify-center text-center gap-6 min-h-[350px]">
                <div className="relative flex items-center justify-center">
                  <div className="animate-spin rounded-full h-20 w-20 border-t-2 border-b-2 border-brand-primary" />
                  <Sparkles className="absolute text-brand-accent h-6 w-6 animate-bounce" />
                </div>
                <div className="flex flex-col gap-1.5 animate-pulse">
                  <span className="text-[13px] font-bold text-text-heading dark:text-dark-text tracking-wider uppercase">Running Parser</span>
                  <span className="text-[11px] text-text-muted dark:text-text-disabled">Checking lexical vectors & exclamations...</span>
                </div>
              </div>
            )}

            {result && !loading && (
              <div className="glass-panel-elevated p-6 flex flex-col gap-5 text-left animate-slide-up">
                
                {/* Result header */}
                <div className="flex items-center justify-between border-b border-borderLight dark:border-dark-border pb-4">
                  <h3 className="text-sm font-bold text-text-heading dark:text-dark-text uppercase tracking-wider">Analysis Result</h3>
                  <span className={`px-3 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider ${getVerdictStyles(result.prediction).badge}`}>
                    {result.prediction}
                  </span>
                </div>

                {/* Score Circular Meter */}
                <div className="flex flex-col items-center justify-center py-4 relative">
                  <svg className="w-36 h-36 transform -rotate-90">
                    {/* Background circle */}
                    <circle
                      cx="72"
                      cy="72"
                      r="45"
                      strokeWidth="10"
                      stroke="currentColor"
                      fill="transparent"
                      className="text-borderLight dark:text-dark-border"
                    />
                    {/* Progress circle */}
                    <circle
                      cx="72"
                      cy="72"
                      r="45"
                      strokeWidth="10"
                      strokeDasharray="283"
                      strokeDashoffset={getCircleStrokeDashOffset(result.confidence)}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                      className={`transition-all duration-1000 ease-out ${getVerdictStyles(result.prediction).circleColor}`}
                    />
                  </svg>
                  
                  {/* Central Text */}
                  <div className="absolute flex flex-col items-center justify-center">
                    <span className={`text-3xl font-extrabold ${getVerdictStyles(result.prediction).accentText}`}>
                      {result.confidence}
                    </span>
                    <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase">Confidence</span>
                  </div>
                </div>

                {/* Verdict Info */}
                <div className="bg-bg-sec dark:bg-dark-card border border-borderLight dark:border-dark-border p-4.5 rounded-2xl flex flex-col gap-1">
                  <h4 className="text-sm font-bold text-text-heading dark:text-dark-text">
                    {getVerdictStyles(result.prediction).title}
                  </h4>
                  <p className="text-xs text-text-muted dark:text-text-disabled leading-relaxed">
                    {getVerdictStyles(result.prediction).description}
                  </p>
                </div>

                {/* Heuristics breakdown */}
                <div className="flex flex-col gap-3">
                  <span className="text-[11px] font-bold text-text-heading dark:text-dark-text tracking-wide uppercase">Linguistic Auditing Details</span>
                  
                  <div className="space-y-3.5">
                    {/* Item 1: Capitalization & Exclamations */}
                    <div className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full mt-1.5 shrink-0 bg-brand-primary" />
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-text-heading dark:text-dark-text">Syntactic Anomalies</span>
                        <span className="text-[11px] text-text-muted dark:text-text-disabled leading-normal">
                          Detected {result.details?.exclamations || 0} exclamation points and standard capitalizations. Excess punctuation often reflects burner propaganda.
                        </span>
                      </div>
                    </div>

                    {/* Item 2: Clickbait flags */}
                    <div className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full mt-1.5 shrink-0 bg-brand-accent" />
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-text-heading dark:text-dark-text">Clickbait Markers</span>
                        <span className="text-[11px] text-text-muted dark:text-text-disabled leading-normal">
                          {result.details?.clickbait_matches?.length > 0 ? (
                            <span>
                              Flagged clickbait triggers:{' '}
                              {result.details.clickbait_matches.map((item, idx) => (
                                <span key={idx} className="font-semibold text-status-fake bg-status-fake/10 px-1.5 py-0.5 rounded border border-status-fake/20 mr-1 text-[10px]">
                                  {item}
                                </span>
                              ))}
                            </span>
                          ) : (
                            'No clickbait buzzwords or sensational indicators detected.'
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Item 3: Source Reference checks */}
                    <div className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full mt-1.5 shrink-0 bg-status-real" />
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-text-heading dark:text-dark-text">Source Consensus</span>
                        <span className="text-[11px] text-text-muted dark:text-text-disabled leading-normal">
                          {result.prediction === 'Authentic' 
                            ? 'Linguistic structures align closely with high-trust articles indexed in veracity databases.'
                            : 'Factual consistency cannot be established with core peer networks.'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

        </section>
      </main>
    </div>
  );
};

export default TextAnalysis;
