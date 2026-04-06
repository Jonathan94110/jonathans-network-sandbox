import { useState } from 'react';
import { Server } from 'lucide-react';
import { switchPortData } from '../data/extendedData';

const portColor = (port) => {
  if (port.status === 'down') return 'bg-brand-border text-brand-muted';
  if (port.type === 'SFP+') return 'bg-purple-500/30 text-purple-300 border-purple-500/40';
  if (port.type === 'PoE+') return 'bg-brand-yellow/25 text-brand-yellow border-brand-yellow/40';
  if (port.type === 'PoE') return 'bg-blue-500/25 text-blue-300 border-blue-500/40';
  return 'bg-status-online/20 text-status-online border-status-online/30';
};

export default function SwitchPorts() {
  const [selected, setSelected] = useState('core-sw');
  const sw = switchPortData[selected];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Switch Port Manager</h1>
        <p className="text-sm text-brand-muted mt-1">Visual port grid — VLAN assignments, PoE, device mapping</p>
      </div>

      {/* Switch selector */}
      <div className="flex gap-3">
        {Object.entries(switchPortData).map(([key, s]) => (
          <button key={key} onClick={() => setSelected(key)}
            className={`flex-1 p-4 rounded-xl border text-left transition-all cursor-pointer ${selected === key ? 'bg-brand-yellow/10 border-brand-yellow/40' : 'bg-brand-card border-brand-border hover:border-brand-yellow/20'}`}>
            <div className="flex items-center gap-2 mb-1">
              <Server size={14} className="text-brand-yellow" />
              <span className="text-sm font-bold text-white">{s.name}</span>
            </div>
            <div className="text-[10px] text-brand-muted">{s.model} — {s.ports.length} ports</div>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex-1 h-1.5 bg-brand-border rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-brand-yellow" style={{ width: `${(s.usedPoe / s.totalPoe) * 100}%` }} />
              </div>
              <span className="text-[10px] text-brand-muted">{s.usedPoe}W / {s.totalPoe}W</span>
            </div>
          </button>
        ))}
      </div>

      {/* Port grid */}
      <div className="bg-brand-card border border-brand-border rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-4">{sw.name} — Port Layout</h3>
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(sw.ports.length, 24)}, minmax(0, 1fr))` }}>
          {sw.ports.map(port => (
            <div key={port.port} className={`relative group rounded-lg border p-1.5 text-center cursor-pointer hover:scale-110 transition-transform ${portColor(port)}`}>
              <div className="text-[10px] font-bold">{port.port}</div>
              <div className="text-[8px] opacity-70">{port.speed}</div>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-50 w-44">
                <div className="bg-brand-dark border border-brand-border rounded-lg p-2 text-left shadow-xl">
                  <div className="text-[10px] font-bold text-white">Port {port.port}</div>
                  <div className="text-[9px] text-brand-muted mt-1 space-y-0.5">
                    <div>Status: <span className={port.status === 'up' ? 'text-status-online' : 'text-status-offline'}>{port.status}</span></div>
                    <div>Speed: {port.speed}</div>
                    <div>VLAN: {port.vlan ?? 'None'}</div>
                    <div>Device: {port.device || 'Empty'}</div>
                    {port.poe > 0 && <div>PoE: {port.poe}W ({port.type})</div>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mt-4 text-[10px] text-brand-muted">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-status-online/20 border border-status-online/30" /> Active</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-brand-yellow/25 border border-brand-yellow/40" /> PoE+</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-500/25 border border-blue-500/40" /> PoE</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-purple-500/30 border border-purple-500/40" /> SFP+</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-brand-border" /> Down/Empty</span>
        </div>
      </div>

      {/* Port table */}
      <div className="bg-brand-card border border-brand-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto max-h-80 overflow-y-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-brand-card">
              <tr className="border-b border-brand-border">
                <th className="text-left px-4 py-2 text-[10px] font-semibold text-brand-muted uppercase">Port</th>
                <th className="text-left px-4 py-2 text-[10px] font-semibold text-brand-muted uppercase">Status</th>
                <th className="text-left px-4 py-2 text-[10px] font-semibold text-brand-muted uppercase">Speed</th>
                <th className="text-left px-4 py-2 text-[10px] font-semibold text-brand-muted uppercase">VLAN</th>
                <th className="text-left px-4 py-2 text-[10px] font-semibold text-brand-muted uppercase">Device</th>
                <th className="text-left px-4 py-2 text-[10px] font-semibold text-brand-muted uppercase">PoE</th>
              </tr>
            </thead>
            <tbody>
              {sw.ports.map(port => (
                <tr key={port.port} className="border-b border-brand-border/30 hover:bg-white/[0.02]">
                  <td className="px-4 py-1.5 text-xs font-mono text-white">{port.port}</td>
                  <td className="px-4 py-1.5 text-xs"><span className={port.status === 'up' ? 'text-status-online' : 'text-status-offline'}>{port.status}</span></td>
                  <td className="px-4 py-1.5 text-xs text-brand-muted font-mono">{port.speed}</td>
                  <td className="px-4 py-1.5 text-xs text-brand-muted">{port.vlan ?? '-'}</td>
                  <td className="px-4 py-1.5 text-xs text-white">{port.device || '-'}</td>
                  <td className="px-4 py-1.5 text-xs text-brand-yellow">{port.poe > 0 ? `${port.poe}W` : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
