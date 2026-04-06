import { useState } from 'react';
import { ShieldAlert, Globe, Ban, Search } from 'lucide-react';
import { idsEvents, threatGeoData } from '../data/extendedData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const sevColor = {
  critical: 'bg-red-500/15 text-red-400 border-red-500/30',
  high: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
  medium: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  low: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
};

export default function ThreatDashboard() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? idsEvents : idsEvents.filter(e => e.severity === filter);
  const counts = { critical: idsEvents.filter(e => e.severity === 'critical').length, high: idsEvents.filter(e => e.severity === 'high').length, medium: idsEvents.filter(e => e.severity === 'medium').length, low: idsEvents.filter(e => e.severity === 'low').length };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">IDS/IPS Threat Dashboard</h1>
        <p className="text-sm text-brand-muted mt-1">UDM Pro Max Intrusion Detection & Prevention</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {Object.entries(counts).map(([sev, count]) => (
          <button key={sev} onClick={() => setFilter(filter === sev ? 'all' : sev)} className={`p-4 rounded-xl border cursor-pointer transition-all ${filter === sev ? sevColor[sev] + ' border' : 'bg-brand-card border-brand-border hover:border-brand-yellow/30'}`}>
            <div className="text-2xl font-bold text-white">{count}</div>
            <div className="text-xs text-brand-muted capitalize">{sev}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Geo chart */}
        <div className="bg-brand-card border border-brand-border rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2"><Globe size={14} className="text-brand-yellow" /> Attack Origins</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={threatGeoData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
              <XAxis type="number" stroke="#555" tick={{ fontSize: 10 }} />
              <YAxis dataKey="country" type="category" stroke="#555" tick={{ fontSize: 10 }} width={70} />
              <Tooltip content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                return (<div className="bg-brand-dark border border-brand-border rounded-lg p-2 text-xs"><span className="text-white">{payload[0].payload.country}: {payload[0].value} attacks</span></div>);
              }} />
              <Bar dataKey="attacks" fill="#FF5252" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Events list */}
        <div className="lg:col-span-2 bg-brand-card border border-brand-border rounded-xl overflow-hidden">
          <div className="px-5 py-3 border-b border-brand-border flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Recent Threat Events</h3>
            <span className="text-xs text-brand-muted">{filtered.length} events</span>
          </div>
          <div className="divide-y divide-brand-border/30 max-h-96 overflow-y-auto">
            {filtered.map(evt => (
              <div key={evt.id} className="px-5 py-3 hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${sevColor[evt.severity]}`}>{evt.severity}</span>
                    <span className="text-sm font-medium text-white">{evt.category}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${evt.action === 'blocked' ? 'bg-status-offline/15 text-status-offline' : 'bg-status-online/15 text-status-online'}`}>
                    {evt.action}
                  </span>
                </div>
                <div className="text-xs text-brand-muted mt-1">{evt.signature}</div>
                <div className="flex items-center gap-4 mt-1.5 text-[10px] text-brand-muted">
                  <span className="font-mono">{evt.source} → {evt.destination}</span>
                  <span>VLAN {evt.vlan}</span>
                  <span>{evt.country}</span>
                  <span>{new Date(evt.timestamp).toLocaleTimeString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
