import { useState } from 'react';
import { Download, CheckCircle, AlertTriangle, RefreshCw } from 'lucide-react';
import { firmwareData } from '../data/extendedData';

export default function FirmwareManager() {
  const [devices, setDevices] = useState(firmwareData);
  const [updating, setUpdating] = useState(null);

  const simulateUpdate = (name) => {
    setUpdating(name);
    setTimeout(() => {
      setDevices(devices.map(d => d.name === name ? { ...d, current: d.latest, status: 'up-to-date', lastUpdated: new Date().toISOString().split('T')[0] } : d));
      setUpdating(null);
    }, 3000);
  };

  const upToDate = devices.filter(d => d.status === 'up-to-date').length;
  const needsUpdate = devices.filter(d => d.status === 'update-available').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Firmware Manager</h1>
        <p className="text-sm text-brand-muted mt-1">Device firmware tracking & staged rollout</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{devices.length}</div>
          <div className="text-xs text-brand-muted">Total Devices</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-status-online">{upToDate}</div>
          <div className="text-xs text-brand-muted">Up to Date</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-status-warning">{needsUpdate}</div>
          <div className="text-xs text-brand-muted">Updates Available</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-brand-yellow">Stable</div>
          <div className="text-xs text-brand-muted">Release Channel</div>
        </div>
      </div>

      <div className="bg-brand-card border border-brand-border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-brand-border">
              <th className="text-left px-5 py-3 text-[10px] font-semibold text-brand-muted uppercase">Device</th>
              <th className="text-left px-5 py-3 text-[10px] font-semibold text-brand-muted uppercase">Name</th>
              <th className="text-left px-5 py-3 text-[10px] font-semibold text-brand-muted uppercase">Current</th>
              <th className="text-left px-5 py-3 text-[10px] font-semibold text-brand-muted uppercase">Latest</th>
              <th className="text-left px-5 py-3 text-[10px] font-semibold text-brand-muted uppercase">Status</th>
              <th className="text-left px-5 py-3 text-[10px] font-semibold text-brand-muted uppercase">Last Updated</th>
              <th className="text-left px-5 py-3 text-[10px] font-semibold text-brand-muted uppercase">Auto</th>
              <th className="text-right px-5 py-3 text-[10px] font-semibold text-brand-muted uppercase">Action</th>
            </tr>
          </thead>
          <tbody>
            {devices.map(d => (
              <tr key={d.name} className="border-b border-brand-border/30 hover:bg-white/[0.02]">
                <td className="px-5 py-3 text-xs text-brand-muted">{d.device}</td>
                <td className="px-5 py-3 text-xs text-white font-medium">{d.name}</td>
                <td className="px-5 py-3 text-xs font-mono text-white">{d.current}</td>
                <td className="px-5 py-3 text-xs font-mono text-brand-yellow">{d.latest}</td>
                <td className="px-5 py-3">
                  {d.status === 'up-to-date' ? (
                    <span className="flex items-center gap-1 text-xs text-status-online"><CheckCircle size={12} /> Current</span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-status-warning"><AlertTriangle size={12} /> Update Available</span>
                  )}
                </td>
                <td className="px-5 py-3 text-xs text-brand-muted">{d.lastUpdated}</td>
                <td className="px-5 py-3 text-xs">{d.autoUpdate ? <span className="text-status-online">On</span> : <span className="text-brand-muted">Off</span>}</td>
                <td className="px-5 py-3 text-right">
                  {d.status === 'update-available' && (
                    <button onClick={() => simulateUpdate(d.name)} disabled={updating === d.name}
                      className="px-3 py-1 bg-brand-yellow text-brand-black text-[10px] font-bold rounded-lg hover:bg-brand-yellow-light cursor-pointer disabled:opacity-50">
                      {updating === d.name ? <RefreshCw size={12} className="animate-spin inline" /> : <><Download size={12} className="inline mr-1" />Update</>}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
