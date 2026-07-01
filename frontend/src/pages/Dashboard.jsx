import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import {
  FileText,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  ArrowUpRight,
  PlusCircle,
  Link as LinkIcon,
  Database
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  CartesianGrid,
  Legend
} from 'recharts';

const API_BASE = 'http://127.0.0.1:5000/api';

const Dashboard = () => {
  const { profile, user, logFeatureUsage } = useAuth();
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState([]);
  
  // KPI states
  const [stats, setStats] = useState({
    total: 0,
    real: 0,
    fake: 0,
    ambiguous: 0,
    accuracy: 94.2
  });

  const [weeklyData, setWeeklyData] = useState([]);
  const [ratioData, setRatioData] = useState([]);
  const [trendData, setTrendData] = useState([]);

  useEffect(() => {
    logFeatureUsage('dashboard_view');
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/history?userId=${user?.id}`);
      if (!response.ok) throw new Error("History API failed");
      const historyList = await response.json();
      
      setLogs(historyList || []);
      calculateMetrics(historyList || []);
    } catch (err) {
      console.error("Failed to fetch history:", err);
    } finally {
      setLoading(false);
    }
  };

  const calculateMetrics = (list) => {
    const total = list.length;
    const real = list.filter(item => item.prediction === 'Authentic').length;
    const fake = list.filter(item => item.prediction === 'Deceptive').length;
    const ambiguous = list.filter(item => item.prediction === 'Ambiguous').length;
    
    // Average confidence of models is our benchmark accuracy
    const totalConfidence = list.reduce((sum, item) => sum + (item.confidence || 0), 0);
    const avgAccuracy = total > 0 ? (totalConfidence / total).toFixed(1) : 94.2;

    setStats({
      total,
      real,
      fake,
      ambiguous,
      accuracy: parseFloat(avgAccuracy)
    });

    // 1. Weekly chart calculations (group by day of week)
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const daysMap = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    list.forEach(item => {
      const dateObj = new Date(item.created_at);
      if (!isNaN(dateObj.getTime()) && dateObj >= oneWeekAgo) {
        const day = dateObj.getDay();
        daysMap[day]++;
      }
    });

    const weeklyChartData = weekdays.map((day, idx) => ({
      name: day,
      count: daysMap[idx]
    }));
    setWeeklyData(weeklyChartData);

    // 2. Ratio chart calculations
    setRatioData([
      { name: 'Authentic', value: real, color: '#22C55E' },
      { name: 'Deceptive', value: fake, color: '#EF4444' },
      { name: 'Ambiguous', value: ambiguous, color: '#F59E0B' }
    ].filter(item => item.value > 0));

    // 3. Trend calculations (grouped chronologically over the past 7 days)
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString([], { month: 'short', day: 'numeric' });
      last7Days.push({
        dateStr,
        rawDate: d.toDateString(),
        volume: 0,
        authentic: 0,
        deceptive: 0
      });
    }

    list.forEach(item => {
      const itemDate = new Date(item.created_at);
      if (!isNaN(itemDate.getTime())) {
        const itemDateStr = itemDate.toDateString();
        const dayBucket = last7Days.find(d => d.rawDate === itemDateStr);
        if (dayBucket) {
          dayBucket.volume++;
          if (item.prediction === 'Authentic') {
            dayBucket.authentic++;
          } else if (item.prediction === 'Deceptive') {
            dayBucket.deceptive++;
          }
        }
      }
    });

    const trendChartData = last7Days.map(d => ({
      date: d.dateStr,
      volume: d.volume,
      authentic: d.authentic,
      deceptive: d.deceptive
    }));
    
    setTrendData(trendChartData);
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Safe': return 'text-status-real bg-status-real/10 border-status-real/20';
      case 'Low Risk': return 'text-status-warning bg-status-warning/10 border-status-warning/20';
      case 'High Risk': return 'text-status-fake bg-status-fake/10 border-status-fake/20';
      default: return 'text-text-muted bg-bg-sec border-borderLight';
    }
  };

  const getPredictionColor = (pred) => {
    switch (pred) {
      case 'Authentic': return 'text-status-real';
      case 'Deceptive': return 'text-status-fake';
      case 'Ambiguous': return 'text-status-warning';
      default: return 'text-text-muted';
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-bg-main dark:bg-dark-bg transition-colors duration-300">
      <Sidebar />

      {/* Main Container */}
      <main className="flex-1 p-6 md:p-10 max-w-[1280px] mx-auto w-full flex flex-col gap-8 overflow-y-auto">
        {/* Welcome Banner */}
        <section className="glass-panel p-8 bg-gradient-to-r from-brand-primary/10 via-brand-accent/5 to-transparent border border-brand-primary/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="text-left flex flex-col gap-1.5">
            <h1 className="text-2xl md:text-3xl font-extrabold text-text-heading dark:text-dark-text tracking-tight">
              Hello, {profile?.full_name || user?.email?.split('@')[0] || 'Auditor'} 👋
            </h1>
            <p className="text-text-muted dark:text-text-disabled text-sm">
              Your NLP credibility auditing engine is fully operational.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/detect"
              className="px-5 py-3 bg-brand-primary hover:bg-brand-hover text-white rounded-btn font-semibold flex items-center gap-2 shadow-glowPrimary transition-all text-[14px]"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Verify Article</span>
            </Link>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Total */}
          <div className="glass-panel p-6 flex items-center justify-between spring-hover">
            <div className="flex flex-col text-left gap-1">
              <span className="text-[11px] font-bold text-text-muted dark:text-text-disabled uppercase tracking-wider">Total Predictions</span>
              <span className="text-3xl font-bold text-text-heading dark:text-dark-text">{loading ? '...' : stats.total}</span>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
              <FileText className="h-6 w-6" />
            </div>
          </div>

          {/* Card 2: Real */}
          <div className="glass-panel p-6 flex items-center justify-between spring-hover">
            <div className="flex flex-col text-left gap-1">
              <span className="text-[11px] font-bold text-text-muted dark:text-text-disabled uppercase tracking-wider">Authentic News</span>
              <span className="text-3xl font-bold text-status-real">{loading ? '...' : stats.real}</span>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-status-real/10 flex items-center justify-center text-status-real">
              <CheckCircle className="h-6 w-6" />
            </div>
          </div>

          {/* Card 3: Fake */}
          <div className="glass-panel p-6 flex items-center justify-between spring-hover">
            <div className="flex flex-col text-left gap-1">
              <span className="text-[11px] font-bold text-text-muted dark:text-text-disabled uppercase tracking-wider">Deceptive Flagged</span>
              <span className="text-3xl font-bold text-status-fake">{loading ? '...' : stats.fake}</span>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-status-fake/10 flex items-center justify-center text-status-fake">
              <AlertTriangle className="h-6 w-6" />
            </div>
          </div>

          {/* Card 4: Accuracy */}
          <div className="glass-panel p-6 flex items-center justify-between spring-hover">
            <div className="flex flex-col text-left gap-1">
              <span className="text-[11px] font-bold text-text-muted dark:text-text-disabled uppercase tracking-wider">Average Confidence</span>
              <span className="text-3xl font-bold text-brand-accent">{loading ? '...' : `${stats.accuracy}%`}</span>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center text-brand-accent">
              <TrendingUp className="h-6 w-6" />
            </div>
          </div>
        </section>

        {/* Charts Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chart Left: Volume Trends */}
          <div className="glass-panel p-6 lg:col-span-8 flex flex-col gap-4 text-left">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-md font-bold text-text-heading dark:text-dark-text uppercase tracking-wider text-xs">Prediction Volume Trend</h3>
              <TrendingUp className="h-4 w-4 text-text-muted" />
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorAuthentic" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22C55E" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorDeceptive" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#64748B" />
                  <YAxis tick={{ fontSize: 11 }} stroke="#64748B" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: '#F8FAFC'
                    }}
                    itemStyle={{ color: '#F8FAFC' }}
                  />
                  <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 'semibold' }} />
                  <Area type="monotone" name="Total Audits" dataKey="volume" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#colorVolume)" />
                  <Area type="monotone" name="Authentic" dataKey="authentic" stroke="#22C55E" strokeWidth={2} fillOpacity={1} fill="url(#colorAuthentic)" />
                  <Area type="monotone" name="Deceptive" dataKey="deceptive" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#colorDeceptive)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart Right: Authenticity Ratio Donut */}
          <div className="glass-panel p-6 lg:col-span-4 flex flex-col justify-between text-left gap-4">
            <h3 className="text-md font-bold text-text-heading dark:text-dark-text uppercase tracking-wider text-xs">Authenticity Ratio</h3>
            <div className="h-48 w-full flex items-center justify-center relative">
              {stats.total === 0 ? (
                <div className="text-text-muted text-sm font-medium">No records available</div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={ratioData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={75}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {ratioData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              )}
              {stats.total > 0 && (
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-2xl font-extrabold text-text-heading dark:text-dark-text">
                    {Math.round((stats.real / (stats.real + stats.fake || 1)) * 100)}%
                  </span>
                  <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase">Factual</span>
                </div>
              )}
            </div>
            
            {/* Donut Legend */}
            <div className="flex flex-col gap-2 pt-2 border-t border-borderLight dark:border-dark-border">
              {ratioData.map((entry) => (
                <div key={entry.name} className="flex items-center justify-between text-xs font-medium">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: entry.color }} />
                    <span className="text-text-body dark:text-slate-300">{entry.name}</span>
                  </div>
                  <span className="font-bold text-text-heading dark:text-dark-text">
                    {entry.value} ({Math.round((entry.value / stats.total) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Action Grid & History Table */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-4 flex flex-col gap-4 text-left">
            <h3 className="text-md font-bold text-text-heading dark:text-dark-text uppercase tracking-wider text-xs">Quick Access</h3>
            <div className="grid grid-cols-1 gap-4 flex-1">
              <Link
                to="/detect"
                className="glass-panel p-5 flex items-start gap-4 hover:border-brand-primary dark:hover:border-brand-accent transition-all group"
              >
                <div className="p-2.5 rounded-xl bg-brand-primary/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all shrink-0">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold text-sm text-text-heading dark:text-dark-text group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors">Verify Text</span>
                  <span className="text-xs text-text-muted dark:text-text-disabled leading-normal">Paste articles for clinical integrity checking.</span>
                </div>
              </Link>

              <Link
                to="/check-link"
                className="glass-panel p-5 flex items-start gap-4 hover:border-brand-primary dark:hover:border-brand-accent transition-all group"
              >
                <div className="p-2.5 rounded-xl bg-brand-primary/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all shrink-0">
                  <LinkIcon className="h-5 w-5" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold text-sm text-text-heading dark:text-dark-text group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors">Audit URL Link</span>
                  <span className="text-xs text-text-muted dark:text-text-disabled leading-normal">Investigate domain records and autor credit scores.</span>
                </div>
              </Link>

              <Link
                to="/history"
                className="glass-panel p-5 flex items-start gap-4 hover:border-brand-primary dark:hover:border-brand-accent transition-all group"
              >
                <div className="p-2.5 rounded-xl bg-brand-primary/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all shrink-0">
                  <Database className="h-5 w-5" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold text-sm text-text-heading dark:text-dark-text group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors">Veracity Database</span>
                  <span className="text-xs text-text-muted dark:text-text-disabled leading-normal">Manage history, perform filters, export backups.</span>
                </div>
              </Link>
            </div>
          </div>

          {/* Recent History Table */}
          <div className="glass-panel p-6 lg:col-span-8 flex flex-col gap-4 text-left">
            <div className="flex items-center justify-between pb-2 border-b border-borderLight dark:border-dark-border">
              <h3 className="text-md font-bold text-text-heading dark:text-dark-text uppercase tracking-wider text-xs">Recent Auditing Runs</h3>
              <Link to="/history" className="text-xs font-semibold text-brand-primary dark:text-brand-accent hover:underline flex items-center gap-1">
                <span>View All Logs</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-[13px] border-collapse">
                <thead>
                  <tr className="text-text-muted dark:text-text-disabled border-b border-borderLight dark:border-dark-border">
                    <th className="pb-3 text-left font-semibold">Date/Time</th>
                    <th className="pb-3 text-left font-semibold">Title/Source</th>
                    <th className="pb-3 text-left font-semibold">Verdict</th>
                    <th className="pb-3 text-left font-semibold">Risk Level</th>
                    <th className="pb-3 text-right font-semibold">Confidence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderLight dark:divide-dark-border">
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-text-muted">
                        <div className="inline-block animate-spin rounded-full h-5 w-5 border-2 border-brand-primary border-t-transparent" />
                        <span className="ml-2 font-medium">Querying database...</span>
                      </td>
                    </tr>
                  ) : logs.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-text-muted font-medium">
                        No recent audits logged. Click "Verify Article" above to begin.
                      </td>
                    </tr>
                  ) : (
                    logs.slice(0, 5).map((log) => {
                      const dateObj = new Date(log.created_at);
                      const displayTime = isNaN(dateObj.getTime())
                        ? 'Offline'
                        : `${dateObj.toLocaleDateString([], { month: 'short', day: 'numeric' })} ${dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

                      return (
                        <tr key={log.id} className="hover:bg-bg-sec/40 dark:hover:bg-dark-card/30 transition-colors">
                          <td className="py-3.5 font-medium text-text-muted dark:text-text-disabled text-xs">
                            {displayTime}
                          </td>
                          <td className="py-3.5 font-bold text-text-heading dark:text-dark-text max-w-[200px] truncate pr-4">
                            {log.title || log.input_value || 'Untitled verification'}
                          </td>
                          <td className="py-3.5 font-bold">
                            <span className={getPredictionColor(log.prediction)}>{log.prediction}</span>
                          </td>
                          <td className="py-3.5">
                            <span className={`px-2.5 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider ${getRiskColor(log.risk_level)}`}>
                              {log.risk_level}
                            </span>
                          </td>
                          <td className="py-3.5 text-right font-bold text-text-heading dark:text-dark-text">
                            {log.confidence}%
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
