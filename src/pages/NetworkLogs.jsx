import { useState } from 'react';
import { ScrollText, AlertTriangle, CheckCircle, Info, XCircle, Search, Filter } from 'lucide-react';
import { networkLogs } from '../data/networkData';

const levelConfig = {
  error: { icon: XCircle, color: 'text-status-offline', bg: 'bg-status-offline/10', border: 'border-status-offline/20', label: 'Error' },
  warning: { icon: AlertTriangle, color: 'text-status-warning', bg: 'bg-status-warning/10', border: 'border-status-warning/20', label: 'Warning' },
  info: { icon: Info, color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20', label: 'Info' },
  success: { icon: CheckCircle, color: 'text-status-online', bg: 'bg-status-online/10', border: 'border-status-online/20', label: 'Success' },
};

export default function NetworkLogs() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');

  const categories = ['all', ...new Set(networkLogs.map(l => l.category))];

  const filtered = networkLogs
    .filter(l => filter === 'all' || l.level === filter)
    .filter(l => catFilter === 'all' || l.category === catFilter)
    .filter(l => !search || l.message.toLowerCase().includes(search.toLowerCase()) || l.source.toLowerCase().includes(search.toLowerCase()));

  const counts = {
    error: networkLogs.filter(l => l.level === 'error').length,
    warning: networkLogs.filter(l => l.level === 'warning').length,
    info: networkLogs.filter(l => l.level === 'info').length,
    success: networkLogs.filter(l => l.level === 'success').length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Network Logs</h1>
        <p className="text-sm text-brand-muted mt-1">Real-time event monitoring — healthy & failing systems</p>
      </div>

      {/* Level counters */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {Object.entries(counts).map(([level, count]) => {
          const cfg = levelConfig[level];
          const Icon = cfg.icon;
          return (
            <button
              key={level}
              onClick={() => setFilter(filter === level ? 'all' : level)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                filter === level
                  ? `${cfg.bg} ${cfg.border} border`
                  : 'bg-brand-card border-brand-border hover:border-brand-yellow/30'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <Icon size={16} className={cfg.color} />
                <span className="text-xs font-medium text-brand-muted uppercase">{cfg.label}</span>
              </div>
              <div className="text-2xl font-bold text-white">{count}</div>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search logs..."
            className="w-full bg-brand-dark border border-brand-border rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none"
          />
        </div>
        <div className="flex bg-brand-dark border border-brand-border rounded-lg overflow-hidden">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCatFilter(cat)}
              className={`px-3 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${catFilter === cat ? 'bg-brand-yellow text-brand-black' : 'text-brand-muted hover:text-white'}`}
            >
              {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Log entries */}
      <div className="space-y-2">
        {filtered.map(log => {
          const cfg = levelConfig[log.level];
          const Icon = cfg.icon;
          return (
            <div key={log.id} className={`${cfg.bg} border ${cfg.border} rounded-xl p-4 transition-all hover:scale-[1.002]`}>
              <div className="flex items-start gap-3">
                <Icon size={16} className={`${cfg.color} mt-0.5 shrink-0`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white">{log.message}</p>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-brand-muted">
                    <span className="font-mono">{new Date(log.timestamp).toLocaleTimeString()}</span>
                    <span className="px-1.5 py-0.5 rounded bg-white/5 text-[10px]">{log.source}</span>
                    <span className="px-1.5 py-0.5 rounded bg-white/5 text-[10px]">{log.category}</span>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${cfg.color} ${cfg.bg}`}>
                  {log.level}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
