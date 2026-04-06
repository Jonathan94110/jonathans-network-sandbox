import { Server, Thermometer, Zap, Fan } from 'lucide-react';
import { rackUnits } from '../data/extendedData';

export default function RackDiagram() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Server Room — Rack Layout</h1>
        <p className="text-sm text-brand-muted mt-1">UniFi SmartRack 6U — HQ2 Server Room</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Rack visual */}
        <div className="lg:col-span-1">
          <div className="bg-brand-card border border-brand-border rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-4 text-center">USR-6U SmartRack</h3>
            <div className="border-2 border-brand-border rounded-lg overflow-hidden">
              {rackUnits.map(unit => (
                <div key={unit.u} className={`flex items-center border-b border-brand-border/50 p-3 hover:bg-white/[0.03] transition-colors ${unit.status === 'online' ? '' : 'opacity-60'}`}>
                  <div className="w-8 text-center">
                    <span className="text-[10px] font-mono text-brand-muted">{unit.u}U</span>
                  </div>
                  <div className={`flex-1 rounded-lg p-2 mx-2 ${unit.status === 'online' ? 'bg-brand-yellow/10 border border-brand-yellow/20' : 'bg-white/5 border border-brand-border'}`}>
                    <div className="flex items-center gap-2">
                      <Server size={12} className={unit.status === 'online' ? 'text-brand-yellow' : 'text-brand-muted'} />
                      <span className="text-xs font-semibold text-white">{unit.device}</span>
                    </div>
                    <div className="text-[9px] text-brand-muted mt-0.5">{unit.model}</div>
                  </div>
                  <div className="w-3">
                    {unit.status === 'online' && <span className="block w-2 h-2 rounded-full bg-status-online animate-pulse" />}
                  </div>
                </div>
              ))}
            </div>

            {/* UPS at bottom */}
            <div className="mt-3 bg-brand-yellow/10 border border-brand-yellow/20 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Zap size={12} className="text-brand-yellow" />
                <span className="text-xs font-semibold text-white">USP-Battery (UPS)</span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-brand-muted">
                <span>Battery: 98%</span>
                <span>Runtime: ~45 min</span>
              </div>
              <div className="w-full h-1.5 bg-brand-border rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-status-online rounded-full" style={{ width: '98%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Device details */}
        <div className="lg:col-span-2 space-y-4">
          {rackUnits.map(unit => (
            <div key={unit.u} className="bg-brand-card border border-brand-border rounded-xl p-4 hover:border-brand-yellow/30 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-yellow/15 flex items-center justify-center">
                    <Server size={16} className="text-brand-yellow" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{unit.device}</h4>
                    <div className="text-[10px] text-brand-muted">{unit.role}</div>
                  </div>
                </div>
                {unit.status === 'online' ? (
                  <span className="px-2 py-0.5 rounded-full bg-status-online/15 text-status-online text-[10px] font-medium border border-status-online/30">Online</span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full bg-white/5 text-brand-muted text-[10px] font-medium border border-brand-border">Passive</span>
                )}
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div><span className="text-brand-muted">Unit:</span> <span className="text-white">{unit.u}U</span></div>
                <div><span className="text-brand-muted">IP:</span> <span className="text-white font-mono">{unit.ip}</span></div>
                <div><span className="text-brand-muted">Power:</span> <span className="text-white">{unit.power}</span></div>
              </div>
            </div>
          ))}

          {/* Environment */}
          <div className="bg-brand-card border border-brand-border rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Server Room Environment</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/[0.03] rounded-lg p-3 text-center">
                <Thermometer size={16} className="mx-auto mb-1 text-brand-yellow" />
                <div className="text-xl font-bold text-white">68°F</div>
                <div className="text-[10px] text-brand-muted">Temperature</div>
              </div>
              <div className="bg-white/[0.03] rounded-lg p-3 text-center">
                <Fan size={16} className="mx-auto mb-1 text-blue-400" />
                <div className="text-xl font-bold text-white">42%</div>
                <div className="text-[10px] text-brand-muted">Humidity</div>
              </div>
              <div className="bg-white/[0.03] rounded-lg p-3 text-center">
                <Zap size={16} className="mx-auto mb-1 text-status-online" />
                <div className="text-xl font-bold text-white">875W</div>
                <div className="text-[10px] text-brand-muted">Total Draw</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
