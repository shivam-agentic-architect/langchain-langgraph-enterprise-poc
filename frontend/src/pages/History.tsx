import React, { useState, useEffect } from 'react';
import { 
  Trash2, 
  Search, 
  ExternalLink, 
  Calendar, 
  CheckCircle2, 
  XCircle,
  FileText,
  AlertCircle
} from 'lucide-react';
import type { HistoryItem } from '../types/workflow';

interface HistoryProps {
  onLoadRun: (item: HistoryItem) => void;
}

export const History: React.FC<HistoryProps> = ({ onLoadRun }) => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch local storage history on render
  useEffect(() => {
    const loadHistory = () => {
      try {
        const saved = localStorage.getItem('ai_agent_history');
        if (saved) {
          setHistory(JSON.parse(saved));
        }
      } catch (e) {
        console.error("Failed to parse local storage execution history", e);
      }
    };
    loadHistory();
  }, []);

  const deleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering row reload click
    const filtered = history.filter(item => item.id !== id);
    setHistory(filtered);
    localStorage.setItem('ai_agent_history', JSON.stringify(filtered));
  };

  const clearAllHistory = () => {
    if (window.confirm("Are you sure you want to delete all workflow history log entries? This action is permanent.")) {
      setHistory([]);
      localStorage.removeItem('ai_agent_history');
    }
  };

  const filteredHistory = history.filter(item => 
    item.requirement.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.timestamp.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Page Title & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Execution History</h2>
          <p className="text-sm text-muted-foreground">Review, search, and reload your previous AI multi-agent orchestrations.</p>
        </div>
        {history.length > 0 && (
          <button
            onClick={clearAllHistory}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-destructive border border-destructive/20 hover:border-destructive/50 hover:bg-destructive/10 rounded-xl transition-all"
          >
            <Trash2 size={14} />
            <span>Wipe History Cache</span>
          </button>
        )}
      </div>

      {/* Stats Summary Panel */}
      {history.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl border bg-card/40">
            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Total Runs</span>
            <p className="text-2xl font-bold mt-1">{history.length}</p>
          </div>
          <div className="p-4 rounded-2xl border bg-card/40">
            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Successful Workflows</span>
            <p className="text-2xl font-bold mt-1 text-emerald-500">
              {history.filter(h => h.status === 'success').length}
            </p>
          </div>
          <div className="p-4 rounded-2xl border bg-card/40 col-span-2 sm:col-span-1">
            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Success Rate</span>
            <p className="text-2xl font-bold mt-1 text-indigo-500">
              {history.length > 0 
                ? `${Math.round((history.filter(h => h.status === 'success').length / history.length) * 100)}%` 
                : '100%'}
            </p>
          </div>
        </div>
      )}

      {/* Filter and Content Card */}
      <div className="rounded-2xl border bg-card shadow-sm overflow-hidden">
        
        {/* Search Bar */}
        <div className="p-4 border-b bg-card/50 flex items-center gap-2">
          <Search size={18} className="text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by keyword, content or submission time..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-transparent border-0 outline-none text-sm placeholder:text-muted-foreground focus:ring-0"
          />
        </div>

        {/* List Content */}
        {filteredHistory.length === 0 ? (
          <div className="py-16 text-center space-y-4 px-6">
            <div className="w-12 h-12 rounded-full bg-muted/60 flex items-center justify-center mx-auto text-muted-foreground">
              {searchTerm ? <AlertCircle size={22} /> : <FileText size={22} />}
            </div>
            <div>
              <h3 className="font-semibold text-sm">
                {searchTerm ? 'No search matches found' : 'No execution history yet'}
              </h3>
              <p className="text-xs text-muted-foreground mt-1 max-w-sm mx-auto">
                {searchTerm 
                  ? 'Try modifying your filter keyword or search term to match recorded entries.'
                  : 'Submit your first project requirements requirement on the main dashboard to generate logs.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="divide-y max-h-[60vh] overflow-y-auto">
            {filteredHistory.map((item) => (
              <div
                key={item.id}
                onClick={() => onLoadRun(item)}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-muted/40 transition-all duration-150 cursor-pointer group"
              >
                {/* Left side: Content description */}
                <div className="space-y-2.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                      item.status === 'success' 
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' 
                        : 'bg-destructive/10 text-destructive border-destructive/20'
                    }`}>
                      {item.status === 'success' ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                      <span>{item.status === 'success' ? 'Completed' : 'Failed'}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground font-mono">
                      <Calendar size={11} />
                      <span>{item.timestamp}</span>
                    </span>
                  </div>

                  <h4 className="font-medium text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {item.requirement}
                  </h4>
                </div>

                {/* Right side: Expand and Actions */}
                <div className="flex items-center gap-3 self-end sm:self-center">
                  <button
                    onClick={(e) => deleteItem(item.id, e)}
                    className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all"
                    title="Delete log entry"
                  >
                    <Trash2 size={15} />
                  </button>
                  <button
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border bg-card hover:bg-muted rounded-xl transition-all"
                  >
                    <span>Inspect</span>
                    <ExternalLink size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
