import { Activity, Wifi, Users, Shield, MonitorSmartphone, HardDrive, ArrowUp, ArrowDown, AlertTriangle, CheckCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { accessPoints, vlans, conferenceRooms, networkLogs, wifiNetworks, users, trafficData } from '../data/networkData';
import StatusBadge from '../components/StatusBadge';

const StatCard = ({ icon: Icon, label, value, sub, accent }) => (
  <div className="bg-brand-card border border-brand-border rounded-xl p-5 hover:border-brand-yellow/30 transition-colors">
    <div className="flex items-center justify-between mb-3">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${accent ? 'bg-brand-yellow/15 text-brand-yellow' : 'bg-white/5 text-brand-muted'}`}>
        <Icon size={20} />
      </div>
      {sub && <span className="text-xs text-brand-muted">{sub}</span>}
    </div>
    <div className="text-2xl font-bold text-white">{value}</div>
    <div className="text-sm text-brand-muted mt-1">{label}</div>
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-brand-dark border border-brand-border rounded-lg p-3 shadow-lg">
      <p className="text-xs text-brand-muted mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-sm" style={{ color: p.color }}>
          {p.name}: {p.value} {p.name === 'clients' ? '' : 'Mbps'}
        </p>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const totalClients = accessPoints.reduce((s, ap) => s + ap.clients, 0);
  const apsOnline = accessPoints.filter(ap => ap.status === 'online').length;
  const errors = networkLogs.filter(l => l.level === 'error').length;
  const roomsInUse = conferenceRooms.filter(r => r.currentMeeting).length;

  const vlanPieData = vlans.map(v => ({ name: v.name, value: v.activeHosts, color: v.color }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Network Dashboard</h1>
          <p className="text-sm text-brand-muted mt-1">HQ2 Floor — Ubiquiti UniFi Ecosystem</p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full bg-status-online animate-pulse" />
          <span className="text-status-online font-medium">System Operational</span>
          <span className="text-brand-muted ml-2">Last updated: just now</span>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Wifi} label="Connected Clients" value={totalClients} sub="across 3 SSIDs" accent />
        <StatCard icon={Activity} label="Access Points" value={`${apsOnline}/${accessPoints.length}`} sub="online" />
        <StatCard icon={MonitorSmartphone} label="Rooms In Use" value={`${roomsInUse}/${conferenceRooms.length}`} sub="conference" />
        <StatCard icon={Shield} label="Threats Blocked" value="14,823" sub="last 24h" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Traffic chart */}
        <div className="lg:col-span-2 bg-brand-card border border-brand-border rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Network Traffic (Today)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={trafficData}>
              <defs>
                <linearGradient id="dlGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FFD600" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#FFD600" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="ulGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#888" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#888" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
              <XAxis dataKey="time" stroke="#555" tick={{ fontSize: 11 }} />
              <YAxis stroke="#555" tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="download" name="Download" stroke="#FFD600" fill="url(#dlGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="upload" name="Upload" stroke="#888" fill="url(#ulGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-6 mt-2 ml-4">
            <div className="flex items-center gap-2 text-xs">
              <ArrowDown size={12} className="text-brand-yellow" />
              <span className="text-brand-muted">Download: <span className="text-white">1,680 Mbps peak</span></span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <ArrowUp size={12} className="text-brand-muted" />
              <span className="text-brand-muted">Upload: <span className="text-white">620 Mbps peak</span></span>
            </div>
          </div>
        </div>

        {/* VLAN distribution */}
        <div className="bg-brand-card border border-brand-border rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4">VLAN Client Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={vlanPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2}>
                {vlanPieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  return (
                    <div className="bg-brand-dark border border-brand-border rounded-lg p-2 text-xs">
                      <span style={{ color: payload[0].payload.color }}>{payload[0].name}: {payload[0].value} hosts</span>
                    </div>
                  );
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
            {vlans.map(v => (
              <div key={v.id} className="flex items-center gap-2 text-xs">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: v.color }} />
                <span className="text-brand-muted truncate">{v.name}</span>
                <span className="text-white ml-auto">{v.activeHosts}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent logs */}
        <div className="bg-brand-card border border-brand-border rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Recent Alerts</h3>
          <div className="space-y-2">
            {networkLogs.filter(l => l.level === 'error' || l.level === 'warning').slice(0, 5).map(log => (
              <div key={log.id} className="flex items-start gap-3 p-2 rounded-lg bg-white/[0.02]">
                {log.level === 'error' ? (
                  <AlertTriangle size={14} className="text-status-offline mt-0.5 shrink-0" />
                ) : (
                  <AlertTriangle size={14} className="text-status-warning mt-0.5 shrink-0" />
                )}
                <div className="min-w-0">
                  <p className="text-xs text-white truncate">{log.message}</p>
                  <p className="text-[10px] text-brand-muted mt-0.5">{log.source} — {new Date(log.timestamp).toLocaleTimeString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AP quick status */}
        <div className="bg-brand-card border border-brand-border rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Access Point Status</h3>
          <div className="space-y-2">
            {accessPoints.map(ap => (
              <div key={ap.id} className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  <StatusBadge status={ap.status} />
                  <div>
                    <span className="text-xs text-white font-medium">{ap.name}</span>
                    <span className="text-[10px] text-brand-muted ml-2">{ap.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-brand-muted">{ap.clients} clients</span>
                  <div className="w-16 h-1.5 bg-brand-border rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${ap.load}%`,
                        background: ap.load > 70 ? '#FF5252' : ap.load > 50 ? '#FFC107' : '#00E676'
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
