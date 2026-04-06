import { ArrowUpDown, Activity, Zap, RefreshCw } from 'lucide-react';
import { uplinkData } from '../data/extendedData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function UplinkMonitor() {
  const { primary, standby, throughputHistory } = uplinkData;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Uplink Monitor</h1>
        <p className="text-sm text-brand-muted mt-1">Primary/Standby fiber link — Active/Standby failover</p>
      </div>

      {/* Link cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {[primary, standby].map((link, i) => (
          <div key={i} className={`bg-brand-card border rounded-xl p-5 ${link.status === 'active' ? 'border-status-online/40' : 'border-brand-border'}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${link.status === 'active' ? 'bg-status-online/15' : 'bg-brand-yellow/15'}`}>
                  <ArrowUpDown size={18} className={link.status === 'active' ? 'text-status-online' : 'text-brand-yellow'} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{link.name}</h3>
                  <div className="text-[10px] text-brand-muted">{link.type} — {link.connector}</div>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${link.status === 'active' ? 'bg-status-online/15 text-status-online border border-status-online/30' : 'bg-brand-yellow/15 text-brand-yellow border border-brand-yellow/30'}`}>
                {link.status === 'active' ? 'ACTIVE' : 'STANDBY'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-3">
              <div className="bg-white/[0.03] rounded-lg p-2 text-center">
                <div className="text-lg font-bold text-white">{link.speed}</div>
                <div className="text-[10px] text-brand-muted">Speed</div>
              </div>
              <div className="bg-white/[0.03] rounded-lg p-2 text-center">
                <div className="text-lg font-bold text-white">{link.latency}ms</div>
                <div className="text-[10px] text-brand-muted">Latency</div>
              </div>
              <div className="bg-white/[0.03] rounded-lg p-2 text-center">
                <div className="text-lg font-bold text-status-online">{link.packetLoss}%</div>
                <div className="text-[10px] text-brand-muted">Loss</div>
              </div>
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between"><span className="text-brand-muted">SFP Port</span><span className="text-white">{link.sfp}</span></div>
              <div className="flex justify-between"><span className="text-brand-muted">Tx Power</span><span className="text-white">{link.txPower} dBm</span></div>
              <div className="flex justify-between"><span className="text-brand-muted">Rx Power</span><span className="text-white">{link.rxPower} dBm</span></div>
              <div className="flex justify-between"><span className="text-brand-muted">Uptime</span><span className="text-white">{link.uptime}</span></div>
            </div>
          </div>
        ))}
      </div>

      {/* Throughput chart */}
      <div className="bg-brand-card border border-brand-border rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Uplink Throughput (Today)</h3>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={throughputHistory}>
            <defs>
              <linearGradient id="inGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FFD600" stopOpacity={0.3} /><stop offset="95%" stopColor="#FFD600" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="outGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00E676" stopOpacity={0.3} /><stop offset="95%" stopColor="#00E676" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
            <XAxis dataKey="time" stroke="#555" tick={{ fontSize: 11 }} />
            <YAxis stroke="#555" tick={{ fontSize: 11 }} />
            <Tooltip content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              return (<div className="bg-brand-dark border border-brand-border rounded-lg p-2 text-xs">
                <div className="text-brand-muted mb-1">{label}</div>
                {payload.map((p, i) => <div key={i} style={{ color: p.color }}>{p.name}: {p.value} Mbps</div>)}
              </div>);
            }} />
            <Area type="monotone" dataKey="inbound" name="Inbound" stroke="#FFD600" fill="url(#inGrad)" strokeWidth={2} />
            <Area type="monotone" dataKey="outbound" name="Outbound" stroke="#00E676" fill="url(#outGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Failover simulation */}
      <div className="bg-brand-card border border-brand-yellow/20 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2"><RefreshCw size={14} className="text-brand-yellow" /> Failover Simulation</h3>
        <p className="text-xs text-brand-muted mb-3">Test automatic failover by simulating a primary link failure. Traffic should switch to standby in less than 10 seconds.</p>
        <button className="px-4 py-2 bg-brand-yellow text-brand-black text-sm font-bold rounded-lg hover:bg-brand-yellow-light cursor-pointer">Simulate Failover</button>
      </div>
    </div>
  );
}
