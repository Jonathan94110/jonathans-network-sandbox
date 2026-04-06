import { useState } from 'react';
import { Laptop, Smartphone, Tablet, Camera, Monitor, Cpu, Search, Wifi } from 'lucide-react';
import { clientFingerprints } from '../data/extendedData';
import StatusBadge from '../components/StatusBadge';

const typeIcon = { laptop: Laptop, phone: Smartphone, tablet: Tablet, camera: Camera, desktop: Monitor, iot: Cpu };
const typeColors = { laptop: 'bg-blue-500/15 text-blue-400', phone: 'bg-green-500/15 text-green-400', tablet: 'bg-purple-500/15 text-purple-400', camera: 'bg-red-500/15 text-red-400', desktop: 'bg-orange-500/15 text-orange-400', iot: 'bg-cyan-500/15 text-cyan-400' };

export default function ClientFingerprinting() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const types = ['all', ...new Set(clientFingerprints.map(c => c.type))];

  const filtered = clientFingerprints
    .filter(c => typeFilter === 'all' || c.type === typeFilter)
    .filter(c => !search || c.hostname.toLowerCase().includes(search.toLowerCase()) || c.ip.includes(search) || c.manufacturer.toLowerCase().includes(search.toLowerCase()));

  const typeCounts = {};
  clientFingerprints.forEach(c => { typeCounts[c.type] = (typeCounts[c.type] || 0) + 1; });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Client Fingerprinting</h1>
        <p className="text-sm text-brand-muted mt-1">Device type detection, OS identification & network mapping</p>
      </div>

      {/* Type summary */}
      <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
        {Object.entries(typeCounts).map(([type, count]) => {
          const Icon = typeIcon[type] || Cpu;
          return (
            <button key={type} onClick={() => setTypeFilter(typeFilter === type ? 'all' : type)}
              className={`p-3 rounded-xl border text-center cursor-pointer transition-all ${typeFilter === type ? 'border-brand-yellow/40 bg-brand-yellow/10' : 'bg-brand-card border-brand-border hover:border-brand-yellow/20'}`}>
              <Icon size={18} className="mx-auto mb-1 text-brand-yellow" />
              <div className="text-lg font-bold text-white">{count}</div>
              <div className="text-[10px] text-brand-muted capitalize">{type}s</div>
            </button>
          );
        })}
      </div>

      <div className="relative max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search hostname, IP, manufacturer..." className="w-full bg-brand-dark border border-brand-border rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
      </div>

      {/* Client cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map(client => {
          const Icon = typeIcon[client.type] || Cpu;
          return (
            <div key={client.id} className="bg-brand-card border border-brand-border rounded-xl p-4 hover:border-brand-yellow/30 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${typeColors[client.type]}`}>
                  <Icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{client.hostname}</div>
                  <div className="text-[10px] text-brand-muted">{client.manufacturer} — {client.os}</div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-brand-muted border border-brand-border capitalize">{client.type}</span>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                <div className="flex justify-between"><span className="text-brand-muted">IP</span><span className="text-white font-mono">{client.ip}</span></div>
                <div className="flex justify-between"><span className="text-brand-muted">MAC</span><span className="text-white font-mono text-[10px]">{client.mac}</span></div>
                <div className="flex justify-between"><span className="text-brand-muted">VLAN</span><span className="text-white">{client.vlan}</span></div>
                <div className="flex justify-between"><span className="text-brand-muted">SSID</span><span className="text-white">{client.ssid}</span></div>
                <div className="flex justify-between"><span className="text-brand-muted">Band</span><span className="text-white">{client.band}</span></div>
                <div className="flex justify-between"><span className="text-brand-muted">Signal</span><span className="text-white">{client.signal ? `${client.signal} dBm` : 'Wired'}</span></div>
                <div className="flex justify-between"><span className="text-brand-muted">Traffic</span><span className="text-brand-yellow">{client.traffic}</span></div>
                <div className="flex justify-between"><span className="text-brand-muted">First Seen</span><span className="text-white">{client.firstSeen}</span></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
