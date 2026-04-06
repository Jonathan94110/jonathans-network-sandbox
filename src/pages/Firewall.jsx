import { useState } from 'react';
import { Shield, Plus, ToggleLeft, ToggleRight, ArrowRight, ChevronUp, ChevronDown } from 'lucide-react';
import { firewallRules } from '../data/networkData';

export default function Firewall() {
  const [rules, setRules] = useState(firewallRules);
  const [showCreate, setShowCreate] = useState(false);
  const [newRule, setNewRule] = useState({ name: '', source: '', destination: '', action: 'BLOCK', ports: '' });

  const toggleRule = (id) => {
    setRules(rules.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  const moveRule = (id, direction) => {
    const idx = rules.findIndex(r => r.id === id);
    if ((direction === 'up' && idx === 0) || (direction === 'down' && idx === rules.length - 1)) return;
    const newRules = [...rules];
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    [newRules[idx], newRules[swapIdx]] = [newRules[swapIdx], newRules[idx]];
    setRules(newRules.map((r, i) => ({ ...r, priority: i + 1 })));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newRule.name) return;
    setRules([...rules, {
      ...newRule,
      id: rules.length + 1,
      enabled: true,
      hits: 0,
      priority: rules.length + 1,
    }]);
    setNewRule({ name: '', source: '', destination: '', action: 'BLOCK', ports: '' });
    setShowCreate(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Firewall Rules</h1>
          <p className="text-sm text-brand-muted mt-1">Inter-VLAN firewall policies — UDM Pro Max IDS/IPS</p>
        </div>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="flex items-center gap-2 px-4 py-2 bg-brand-yellow text-brand-black text-sm font-semibold rounded-lg hover:bg-brand-yellow-light transition-colors cursor-pointer"
        >
          <Plus size={16} /> Add Rule
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{rules.length}</div>
          <div className="text-xs text-brand-muted">Total Rules</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-status-online">{rules.filter(r => r.enabled).length}</div>
          <div className="text-xs text-brand-muted">Active</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-status-offline">{rules.filter(r => r.action === 'BLOCK').length}</div>
          <div className="text-xs text-brand-muted">Block Rules</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-brand-yellow">{rules.reduce((s, r) => s + r.hits, 0).toLocaleString()}</div>
          <div className="text-xs text-brand-muted">Total Hits</div>
        </div>
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} className="bg-brand-card border border-brand-yellow/30 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-brand-yellow mb-4">New Firewall Rule</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <input value={newRule.name} onChange={e => setNewRule({ ...newRule, name: e.target.value })} placeholder="Rule name" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
            <input value={newRule.source} onChange={e => setNewRule({ ...newRule, source: e.target.value })} placeholder="Source" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
            <input value={newRule.destination} onChange={e => setNewRule({ ...newRule, destination: e.target.value })} placeholder="Destination" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
            <select value={newRule.action} onChange={e => setNewRule({ ...newRule, action: e.target.value })} className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white focus:border-brand-yellow outline-none">
              <option value="BLOCK">BLOCK</option>
              <option value="ALLOW">ALLOW</option>
            </select>
            <input value={newRule.ports} onChange={e => setNewRule({ ...newRule, ports: e.target.value })} placeholder="Ports" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
          </div>
          <div className="flex gap-2 mt-3">
            <button type="submit" className="px-4 py-2 bg-brand-yellow text-brand-black text-sm font-semibold rounded-lg hover:bg-brand-yellow-light cursor-pointer">Save</button>
            <button type="button" onClick={() => setShowCreate(false)} className="px-4 py-2 bg-brand-border text-white text-sm rounded-lg hover:bg-white/10 cursor-pointer">Cancel</button>
          </div>
        </form>
      )}

      {/* Rules list */}
      <div className="space-y-2">
        {rules.map(rule => (
          <div key={rule.id} className={`bg-brand-card border rounded-xl p-4 transition-all ${rule.enabled ? 'border-brand-border hover:border-brand-yellow/30' : 'border-brand-border/50 opacity-50'}`}>
            <div className="flex items-center gap-4">
              {/* Priority controls */}
              <div className="flex flex-col items-center gap-0.5">
                <button onClick={() => moveRule(rule.id, 'up')} className="p-0.5 text-brand-muted hover:text-brand-yellow cursor-pointer"><ChevronUp size={14} /></button>
                <span className="text-xs font-mono text-brand-muted w-5 text-center">{rule.priority}</span>
                <button onClick={() => moveRule(rule.id, 'down')} className="p-0.5 text-brand-muted hover:text-brand-yellow cursor-pointer"><ChevronDown size={14} /></button>
              </div>

              {/* Toggle */}
              <button onClick={() => toggleRule(rule.id)} className="cursor-pointer">
                {rule.enabled ? (
                  <ToggleRight size={28} className="text-status-online" />
                ) : (
                  <ToggleLeft size={28} className="text-brand-muted" />
                )}
              </button>

              {/* Action badge */}
              <div className={`px-3 py-1 rounded-lg text-xs font-bold ${rule.action === 'BLOCK' ? 'bg-status-offline/15 text-status-offline border border-status-offline/30' : 'bg-status-online/15 text-status-online border border-status-online/30'}`}>
                {rule.action}
              </div>

              {/* Rule details */}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white">{rule.name}</div>
                <div className="flex items-center gap-2 text-xs text-brand-muted mt-1">
                  <span className="font-mono">{rule.source}</span>
                  <ArrowRight size={12} className="text-brand-yellow shrink-0" />
                  <span className="font-mono">{rule.destination}</span>
                </div>
              </div>

              {/* Ports */}
              <div className="text-right hidden md:block">
                <div className="text-xs text-brand-muted">Ports</div>
                <div className="text-sm text-white font-mono">{rule.ports}</div>
              </div>

              {/* Hits */}
              <div className="text-right">
                <div className="text-xs text-brand-muted">Hits</div>
                <div className="text-sm font-bold text-brand-yellow">{rule.hits.toLocaleString()}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
