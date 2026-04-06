import { useState } from 'react';
import { Server, Plus, Search, RefreshCw } from 'lucide-react';
import { dhcpLeases, vlans } from '../data/networkData';
import StatusBadge from '../components/StatusBadge';

export default function DhcpManagement() {
  const [leases, setLeases] = useState(dhcpLeases);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [newLease, setNewLease] = useState({ ip: '', mac: '', hostname: '', vlan: 10, type: 'static' });

  const filtered = leases
    .filter(l => filter === 'all' || (filter === 'static' && l.type === 'static') || (filter === 'dynamic' && l.type === 'dynamic'))
    .filter(l => !search || l.hostname.toLowerCase().includes(search.toLowerCase()) || l.ip.includes(search) || l.mac.toLowerCase().includes(search.toLowerCase()));

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newLease.ip || !newLease.mac) return;
    setLeases([...leases, { ...newLease, vlan: parseInt(newLease.vlan), expires: newLease.type === 'static' ? 'N/A' : '2026-04-07T10:00:00', status: 'active' }]);
    setNewLease({ ip: '', mac: '', hostname: '', vlan: 10, type: 'static' });
    setShowCreate(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">DHCP Management</h1>
          <p className="text-sm text-brand-muted mt-1">UDM Pro Max DHCP server — per-VLAN lease management</p>
        </div>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="flex items-center gap-2 px-4 py-2 bg-brand-yellow text-brand-black text-sm font-semibold rounded-lg hover:bg-brand-yellow-light transition-colors cursor-pointer"
        >
          <Plus size={16} /> Create Reservation
        </button>
      </div>

      {/* DHCP Pool Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        {vlans.map(v => (
          <div key={v.id} className="bg-brand-card border border-brand-border rounded-xl p-3 text-center">
            <div className="text-[10px] text-brand-muted mb-1">VLAN {v.id} — {v.name}</div>
            <div className="text-lg font-bold text-white">{v.activeHosts}</div>
            <div className="text-[10px] text-brand-muted">active leases</div>
            <div className="w-full h-1 bg-brand-border rounded-full mt-2 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${(v.activeHosts / 151) * 100}%`, background: v.color }} />
            </div>
          </div>
        ))}
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} className="bg-brand-card border border-brand-yellow/30 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-brand-yellow mb-4">New DHCP Reservation</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <input value={newLease.ip} onChange={e => setNewLease({ ...newLease, ip: e.target.value })} placeholder="IP Address" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
            <input value={newLease.mac} onChange={e => setNewLease({ ...newLease, mac: e.target.value })} placeholder="MAC Address" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
            <input value={newLease.hostname} onChange={e => setNewLease({ ...newLease, hostname: e.target.value })} placeholder="Hostname" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
            <select value={newLease.vlan} onChange={e => setNewLease({ ...newLease, vlan: e.target.value })} className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white focus:border-brand-yellow outline-none">
              {vlans.map(v => <option key={v.id} value={v.id}>VLAN {v.id} — {v.name}</option>)}
            </select>
            <select value={newLease.type} onChange={e => setNewLease({ ...newLease, type: e.target.value })} className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white focus:border-brand-yellow outline-none">
              <option value="static">Static</option>
              <option value="dynamic">Dynamic</option>
            </select>
          </div>
          <div className="flex gap-2 mt-3">
            <button type="submit" className="px-4 py-2 bg-brand-yellow text-brand-black text-sm font-semibold rounded-lg hover:bg-brand-yellow-light cursor-pointer">Save</button>
            <button type="button" onClick={() => setShowCreate(false)} className="px-4 py-2 bg-brand-border text-white text-sm rounded-lg hover:bg-white/10 cursor-pointer">Cancel</button>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by hostname, IP, or MAC..."
            className="w-full bg-brand-dark border border-brand-border rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none"
          />
        </div>
        <div className="flex bg-brand-dark border border-brand-border rounded-lg overflow-hidden">
          {['all', 'static', 'dynamic'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${filter === f ? 'bg-brand-yellow text-brand-black' : 'text-brand-muted hover:text-white'}`}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Lease Table */}
      <div className="bg-brand-card border border-brand-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-border">
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">IP Address</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">MAC Address</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">Hostname</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">VLAN</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">Type</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">Expires</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((l, i) => (
                <tr key={i} className="border-b border-brand-border/50 hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-3 text-sm text-white font-mono">{l.ip}</td>
                  <td className="px-5 py-3 text-sm text-brand-muted font-mono text-[11px]">{l.mac}</td>
                  <td className="px-5 py-3 text-sm text-white">{l.hostname}</td>
                  <td className="px-5 py-3">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-brand-muted border border-brand-border">
                      VLAN {l.vlan}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-medium ${l.type === 'static' ? 'text-brand-yellow' : 'text-brand-muted'}`}>
                      {l.type}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-brand-muted">
                    {l.expires === 'N/A' ? 'Never' : new Date(l.expires).toLocaleString()}
                  </td>
                  <td className="px-5 py-3"><StatusBadge status={l.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
