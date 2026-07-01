import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';
import {
  Search,
  Filter,
  Download,
  Trash2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  FileText,
  Link as LinkIcon
} from 'lucide-react';

const API_BASE = 'http://127.0.0.1:5000/api';

const History = () => {
  const { user, logFeatureUsage } = useAuth();
  
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterVerdict, setFilterVerdict] = useState('all');
  const [inspectingLog, setInspectingLog] = useState(null);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    logFeatureUsage('history_view');
    fetchLogs();
  }, [user]); // Re-fetch logs if user state updates

  const fetchLogs = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/history?userId=${user?.id}`);
      if (!response.ok) throw new Error("History fetch failed");
      const data = await response.json();
      setLogs(data || []);
    } catch (err) {
      console.error(err);
      // Fallback direct read from Supabase if Flask server is offline
      try {
        const { data, error } = await supabase
          .from('veracity_logs')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });
        if (!error) setLogs(data || []);
      } catch (dbErr) {
        console.error("Direct DB fetch failed:", dbErr);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this log entry?")) return;

    try {
      // 1. Delete from Supabase
      const { error } = await supabase.from('veracity_logs').delete().eq('id', id);
      if (error) throw error;
      
      // 2. Update UI State
      setLogs(prev => prev.filter(log => log.id !== id));
      alert("Verification log deleted successfully.");
    } catch (err) {
      console.error("Failed to delete log:", err);
      alert("Failed to delete log due to Supabase access policies. Please check schema privileges.");
    }
  };

  const handleExportCSV = () => {
    if (logs.length === 0) return;

    const headers = ['Created At', 'Type', 'Title', 'Input Value', 'Prediction', 'Confidence', 'Risk Level'];
    
    const rows = logs.map(item => [
      item.created_at,
      item.type,
      item.title ? `"${item.title.replace(/"/g, '""')}"` : 'Untitled',
      `"${item.input_value.replace(/"/g, '""')}"`,
      item.prediction,
      item.confidence,
      item.risk_level
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `verifact_veracity_logs_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtering Logic
  const filteredLogs = logs.filter(log => {
    const textToSearch = `${log.title || ''} ${log.input_value || ''} ${log.prediction || ''}`.toLowerCase();
    const matchesSearch = textToSearch.includes(searchQuery.toLowerCase());
    
    const matchesType = filterType === 'all' || log.type === filterType;
    const matchesVerdict = filterVerdict === 'all' || log.prediction === filterVerdict;

    return matchesSearch && matchesType && matchesVerdict;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredLogs.slice(indexOfFirstItem, indexOfLastItem);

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

      {/* Main Workspace */}
      <main className="flex-1 p-6 md:p-10 max-w-[1280px] mx-auto w-full flex flex-col gap-8 overflow-y-auto">
        
        {/* Page Header */}
        <div className="text-left flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-borderLight dark:border-dark-border">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl md:text-3xl font-extrabold text-text-heading dark:text-dark-text tracking-tight">
              Prediction History
            </h1>
            <p className="text-text-muted dark:text-text-disabled text-sm">
              Manage database audit logs, export reports, and perform filter searches.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchLogs}
              className="p-2.5 bg-bg-sec hover:bg-borderLight dark:bg-dark-card dark:hover:bg-dark-border border border-borderLight dark:border-dark-border rounded-btn text-text-body dark:text-dark-text transition-all"
              title="Refresh Logs"
            >
              <RefreshCw className="h-4.5 w-4.5" />
            </button>
            <button
              onClick={handleExportCSV}
              disabled={logs.length === 0}
              className="px-5 py-2.5 bg-brand-primary hover:bg-brand-hover text-white rounded-btn font-semibold flex items-center gap-2 shadow-glowPrimary disabled:opacity-50 transition-all text-sm"
            >
              <Download className="h-4.5 w-4.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Filters and Search toolbar */}
        <section className="glass-panel p-5 flex flex-col md:flex-row gap-4 items-stretch md:items-center">
          {/* Search bar */}
          <div className="relative flex-1 text-left">
            <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-muted dark:text-text-disabled" />
            <input
              type="text"
              placeholder="Search by keywords or title..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className="w-full pl-11 pr-4 py-3 bg-bg-sec dark:bg-dark-card border border-borderLight dark:border-dark-border rounded-input text-sm text-text-body dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-primary/50 dark:focus:ring-brand-accent/50 focus:bg-white dark:focus:bg-dark-bg transition-all"
            />
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-text-heading dark:text-dark-text tracking-wide uppercase shrink-0">
              <Filter className="h-3.5 w-3.5" />
              <span>Filters</span>
            </div>
            
            <select
              value={filterType}
              onChange={(e) => { setFilterType(e.target.value); setCurrentPage(1); }}
              className="px-4 py-2.5 bg-bg-sec dark:bg-dark-card border border-borderLight dark:border-dark-border rounded-btn text-xs font-semibold text-text-body dark:text-dark-text focus:outline-none"
            >
              <option value="all">All Types</option>
              <option value="text">Text only</option>
              <option value="url">URL only</option>
            </select>

            <select
              value={filterVerdict}
              onChange={(e) => { setFilterVerdict(e.target.value); setCurrentPage(1); }}
              className="px-4 py-2.5 bg-bg-sec dark:bg-dark-card border border-borderLight dark:border-dark-border rounded-btn text-xs font-semibold text-text-body dark:text-dark-text focus:outline-none"
            >
              <option value="all">All Verdicts</option>
              <option value="Authentic">Authentic</option>
              <option value="Deceptive">Deceptive</option>
              <option value="Ambiguous">Ambiguous</option>
            </select>
          </div>
        </section>

        {/* Database logs Table Grid */}
        <section className="glass-panel p-6 text-left flex flex-col gap-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="text-text-muted dark:text-text-disabled border-b border-borderLight dark:border-dark-border">
                  <th className="pb-3 text-left font-semibold">Date/Time</th>
                  <th className="pb-3 text-left font-semibold">Source Type</th>
                  <th className="pb-3 text-left font-semibold">Title/Content Snippet</th>
                  <th className="pb-3 text-left font-semibold">Verdict</th>
                  <th className="pb-3 text-left font-semibold">Risk Level</th>
                  <th className="pb-3 text-left font-semibold">Confidence</th>
                  <th className="pb-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderLight dark:divide-dark-border">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-text-muted">
                      <div className="inline-block animate-spin rounded-full h-6 w-6 border-2 border-brand-primary border-t-transparent" />
                      <span className="ml-2 font-semibold">Loading veracity archives...</span>
                    </td>
                  </tr>
                ) : filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-text-muted font-semibold">
                      No matching records found.
                    </td>
                  </tr>
                ) : (
                  currentItems.map((log) => {
                    const dateObj = new Date(log.created_at);
                    const formattedDate = isNaN(dateObj.getTime())
                      ? 'Offline'
                      : `${dateObj.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })} ${dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

                    return (
                      <tr key={log.id} className="hover:bg-bg-sec/45 dark:hover:bg-dark-card/30 transition-colors">
                        <td className="py-4 font-medium text-text-muted dark:text-text-disabled text-xs">
                          {formattedDate}
                        </td>
                        <td className="py-4">
                          <span className="inline-flex items-center gap-1 bg-bg-sec dark:bg-dark-card px-2.5 py-1 rounded border border-borderLight dark:border-dark-border text-[11px] font-semibold text-text-body dark:text-slate-300">
                            {log.type === 'url' ? <LinkIcon className="h-3 w-3 text-brand-primary" /> : <FileText className="h-3 w-3 text-brand-accent" />}
                            <span className="capitalize">{log.type}</span>
                          </span>
                        </td>
                        <td className="py-4 font-bold text-text-heading dark:text-dark-text max-w-[240px] truncate pr-4">
                          {log.title || log.input_value || 'Untitled verification'}
                        </td>
                        <td className="py-4 font-bold">
                          <span className={getPredictionColor(log.prediction)}>{log.prediction}</span>
                        </td>
                        <td className="py-4">
                          <span className={`px-2.5 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider ${getRiskColor(log.risk_level)}`}>
                            {log.risk_level}
                          </span>
                        </td>
                        <td className="py-4 font-extrabold text-text-heading dark:text-dark-text">
                          {log.confidence}%
                        </td>
                        <td className="py-4 text-right">
                          <div className="flex items-center justify-end gap-2.5">
                            <button
                              onClick={() => setInspectingLog(log)}
                              className="p-1.5 text-text-muted hover:text-brand-primary dark:text-text-disabled dark:hover:text-dark-text hover:bg-bg-sec dark:hover:bg-dark-border rounded-lg transition-all"
                              title="View details"
                            >
                              <ExternalLink className="h-4.5 w-4.5" />
                            </button>
                            <button
                              onClick={() => handleDelete(log.id)}
                              className="p-1.5 text-text-muted hover:text-status-fake dark:text-text-disabled dark:hover:text-status-fake hover:bg-status-fake/10 rounded-lg transition-all"
                              title="Delete log"
                            >
                              <Trash2 className="h-4.5 w-4.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Toolbar */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-borderLight dark:border-dark-border pt-4 text-xs font-semibold text-text-muted">
              <span>
                Showing <span className="font-extrabold text-text-heading dark:text-dark-text">{indexOfFirstItem + 1}</span> to{' '}
                <span className="font-extrabold text-text-heading dark:text-dark-text">{Math.min(indexOfLastItem, filteredLogs.length)}</span> of{' '}
                <span className="font-extrabold text-text-heading dark:text-dark-text">{filteredLogs.length}</span> logs
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 border border-borderLight dark:border-dark-border rounded-lg hover:bg-bg-sec dark:hover:bg-dark-card disabled:opacity-50 text-text-body dark:text-dark-text transition-all"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="px-3">
                  Page <span className="font-bold text-text-heading dark:text-dark-text">{currentPage}</span> of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-borderLight dark:border-dark-border rounded-lg hover:bg-bg-sec dark:hover:bg-dark-card disabled:opacity-50 text-text-body dark:text-dark-text transition-all"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Custom Inspect Modal */}
      {inspectingLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-[500px] bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-3xl p-6 shadow-2xl flex flex-col gap-5 text-left relative glass-panel-elevated animate-scale-up">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <h3 className="text-lg font-bold text-text-heading dark:text-white">
                VeriFact Audit Details
              </h3>
              <button 
                onClick={() => setInspectingLog(null)}
                className="text-text-muted hover:text-text-heading dark:text-text-disabled dark:hover:text-white p-1 hover:bg-bg-sec dark:hover:bg-dark-border rounded-lg transition-all cursor-pointer"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-4 text-sm text-text-body dark:text-slate-300 max-h-[400px] overflow-y-auto pr-1">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase tracking-wide">Audit Title</span>
                <span className="font-semibold text-text-heading dark:text-white">{inspectingLog.title || 'Untitled Verification'}</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase tracking-wide">Source Type</span>
                  <span className="capitalize font-semibold text-text-heading dark:text-white">{inspectingLog.type}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase tracking-wide">Veracity Rating</span>
                  <span className={`font-bold ${getPredictionColor(inspectingLog.prediction)}`}>{inspectingLog.prediction}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase tracking-wide">Confidence Score</span>
                  <span className="font-semibold text-text-heading dark:text-white">{inspectingLog.confidence}%</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase tracking-wide">Risk Assessment</span>
                  <span className={`font-bold ${getPredictionColor(inspectingLog.prediction)}`}>{inspectingLog.risk_level}</span>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-text-muted dark:text-text-disabled uppercase tracking-wide">Audited Input Value</span>
                <div className="p-3 bg-bg-sec dark:bg-dark-card/50 border border-slate-100 dark:border-slate-800 rounded-xl font-mono text-xs break-all leading-normal max-h-32 overflow-y-auto">
                  {inspectingLog.input_value}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end border-t border-slate-100 dark:border-slate-800/80 pt-3">
              <button
                onClick={() => setInspectingLog(null)}
                className="px-5 py-2 bg-brand-primary hover:bg-brand-hover text-white text-xs font-semibold rounded-btn shadow-glowPrimary transition-all cursor-pointer"
              >
                Close Audit
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default History;
