import { useState } from 'react';
import { Wifi, WifiOff, Eye, EyeOff, Shield, Users, Gauge, Radio, ToggleLeft, ToggleRight, Settings } from 'lucide-react';
import { wifiNetworks } from '../data/networkData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { accessPoints } from '../data/networkData';

export default function WifiNetworks() {
  const [networks, setNetworks] = useState(wifiNetworks);

  const toggleNetwork = (id) => {
    setNetworks(networks.map(n => n.id === id ? { ...n, enabled: !n.enabled } : n));
  };

  const clientsByAp = accessPoints.map(ap => ({
    name: ap.id,
    clients: ap.clients,
    location: ap.location,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">WiFi Networks</h1>
        <p className="text-sm text-brand-muted mt-1">SSID management — Jonathan Prime, Guest Network & IoT</p>
      </div>

      {/* Network Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {networks.map(net => (
          <div key={net.id} className={`bg-brand-card border rounded-xl p-5 transition-all ${net.enabled ? 'border-brand-border hover:border-brand-yellow/30' : 'border-brand-border/50 opacity-60'}`}>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${net.id === 'ssid-1' ? 'bg-brand-yellow/15' : net.id === 'ssid-2' ? 'bg-orange-500/15' : 'bg-blue-500/15'}`}>
                  <Wifi size={22} className={net.id === 'ssid-1' ? 'text-brand-yellow' : net.id === 'ssid-2' ? 'text-orange-400' : 'text-blue-400'} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{net.name}</h3>
                  <div className="text-[10px] text-brand-muted font-mono">SSID: {net.ssid}</div>
                </div>
              </div>
              <button onClick={() => toggleNetwork(net.id)} className="cursor-pointer">
                {net.enabled ? (
                  <ToggleRight size={32} className="text-status-online" />
                ) : (
                  <ToggleLeft size={32} className="text-brand-muted" />
                )}
              </button>
            </div>

            {/* Description */}
            <p className="text-xs text-brand-muted mb-4">{net.description}</p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-white/[0.03] rounded-lg p-3 text-center">
                <Users size={14} className="mx-auto mb-1 text-brand-yellow" />
                <div className="text-xl font-bold text-white">{net.clients}</div>
                <div className="text-[10px] text-brand-muted">Clients</div>
              </div>
              <div className="bg-white/[0.03] rounded-lg p-3 text-center">
                <Gauge size={14} className="mx-auto mb-1 text-brand-yellow" />
                <div className="text-xl font-bold text-white">{net.bandwidth}</div>
                <div className="text-[10px] text-brand-muted">Bandwidth</div>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-brand-muted flex items-center gap-1.5"><Shield size={11} /> Security</span>
                <span className="text-white">{net.security}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted flex items-center gap-1.5"><Radio size={11} /> Bands</span>
                <span className="text-white">{net.bands}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted flex items-center gap-1.5">
                  {net.visible ? <Eye size={11} /> : <EyeOff size={11} />} Visibility
                </span>
                <span className="text-white">{net.visible ? 'Broadcast' : 'Hidden'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">VLAN</span>
                <span className="text-white font-mono">VLAN {net.vlan}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">Band Steering</span>
                <span className={net.bandSteering ? 'text-status-online' : 'text-brand-muted'}>{net.bandSteering ? 'Enabled' : 'Disabled'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">Min RSSI</span>
                <span className="text-white font-mono">{net.minRssi} dBm</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Client distribution chart */}
      <div className="bg-brand-card border border-brand-border rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Clients per Access Point</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={clientsByAp}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
            <XAxis dataKey="name" stroke="#555" tick={{ fontSize: 11 }} />
            <YAxis stroke="#555" tick={{ fontSize: 11 }} />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0].payload;
                return (
                  <div className="bg-brand-dark border border-brand-border rounded-lg p-3 shadow-lg text-xs">
                    <div className="text-white font-medium">{d.name}</div>
                    <div className="text-brand-muted">{d.location}</div>
                    <div className="text-brand-yellow mt-1">{d.clients} clients</div>
                  </div>
                );
              }}
            />
            <Bar dataKey="clients" fill="#FFD600" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
