import { useState } from 'react';
import { Network, Plus, Settings, Trash2 } from 'lucide-react';
import { vlans } from '../data/networkData';

export default function VlanControls() {
  const [vlanList, setVlanList] = useState(vlans);
  const [showCreate, setShowCreate] = useState(false);
  const [newVlan, setNewVlan] = useState({ id: '', name: '', subnet: '', gateway: '', purpose: '' });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newVlan.id || !newVlan.name) return;
    setVlanList([...vlanList, {
      ...newVlan,
      id: parseInt(newVlan.id),
      dhcpRange: `10.10.${newVlan.id}.100 - .250`,
      activeHosts: 0,
      color: '#FFD600'
    }]);
    setNewVlan({ id: '', name: '', subnet: '', gateway: '', purpose: '' });
    setShowCreate(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">VLAN Controls & Assignments</h1>
          <p className="text-sm text-brand-muted mt-1">Layer 3 segmentation managed by UDM Pro Max</p>
        </div>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="flex items-center gap-2 px-4 py-2 bg-brand-yellow text-brand-black text-sm font-semibold rounded-lg hover:bg-brand-yellow-light transition-colors cursor-pointer"
        >
          <Plus size={16} /> Create VLAN
        </button>
      </div>

      {/* Create VLAN form */}
      {showCreate && (
        <form onSubmit={handleCreate} className="bg-brand-card border border-brand-yellow/30 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-brand-yellow mb-4">New VLAN Configuration</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <input value={newVlan.id} onChange={e => setNewVlan({ ...newVlan, id: e.target.value })} placeholder="VLAN ID" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
            <input value={newVlan.name} onChange={e => setNewVlan({ ...newVlan, name: e.target.value })} placeholder="Name" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
            <input value={newVlan.subnet} onChange={e => setNewVlan({ ...newVlan, subnet: e.target.value })} placeholder="Subnet (e.g. 10.10.60.0/24)" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
            <input value={newVlan.gateway} onChange={e => setNewVlan({ ...newVlan, gateway: e.target.value })} placeholder="Gateway" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
            <input value={newVlan.purpose} onChange={e => setNewVlan({ ...newVlan, purpose: e.target.value })} placeholder="Purpose" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
          </div>
          <div className="flex gap-2 mt-3">
            <button type="submit" className="px-4 py-2 bg-brand-yellow text-brand-black text-sm font-semibold rounded-lg hover:bg-brand-yellow-light cursor-pointer">Save</button>
            <button type="button" onClick={() => setShowCreate(false)} className="px-4 py-2 bg-brand-border text-white text-sm rounded-lg hover:bg-white/10 cursor-pointer">Cancel</button>
          </div>
        </form>
      )}

      {/* VLAN Table */}
      <div className="bg-brand-card border border-brand-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-border">
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">VLAN</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">Name</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">Subnet</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">Gateway</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">DHCP Range</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">Purpose</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">Hosts</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vlanList.map(v => (
                <tr key={v.id} className="border-b border-brand-border/50 hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ background: v.color }} />
                      <span className="text-sm font-bold text-white">{v.id}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-white font-medium">{v.name}</td>
                  <td className="px-5 py-3 text-sm text-brand-muted font-mono">{v.subnet}</td>
                  <td className="px-5 py-3 text-sm text-brand-muted font-mono">{v.gateway}</td>
                  <td className="px-5 py-3 text-sm text-brand-muted font-mono">{v.dhcpRange}</td>
                  <td className="px-5 py-3 text-sm text-brand-muted">{v.purpose}</td>
                  <td className="px-5 py-3">
                    <span className="text-sm font-semibold text-white">{v.activeHosts}</span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button className="p-1.5 rounded hover:bg-white/10 text-brand-muted hover:text-brand-yellow transition-colors cursor-pointer">
                      <Settings size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* VLAN Visual Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {vlanList.map(v => (
          <div key={v.id} className="bg-brand-card border border-brand-border rounded-xl p-4 hover:border-brand-yellow/30 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${v.color}20` }}>
                  <Network size={16} style={{ color: v.color }} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">VLAN {v.id}</div>
                  <div className="text-[10px] text-brand-muted">{v.name}</div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-brand-muted">Active Hosts</span>
              <span className="text-white font-bold">{v.activeHosts}</span>
            </div>
            <div className="w-full h-1.5 bg-brand-border rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${(v.activeHosts / 253) * 100}%`, background: v.color }} />
            </div>
            <div className="text-[10px] text-brand-muted mt-1">{v.activeHosts}/253 addresses used</div>
          </div>
        ))}
      </div>
    </div>
  );
}
