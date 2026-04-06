import { Camera, Circle, HardDrive, Clock } from 'lucide-react';
import { cameraFeeds } from '../data/extendedData';
import StatusBadge from '../components/StatusBadge';

export default function CameraGrid() {
  const online = cameraFeeds.filter(c => c.status === 'recording').length;
  const totalStorage = cameraFeeds.reduce((s, c) => s + (parseFloat(c.storage) || 0), 0).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Camera Grid</h1>
        <p className="text-sm text-brand-muted mt-1">UniFi Protect — 10x G5 Turret Ultra (VLAN 50)</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{cameraFeeds.length}</div>
          <div className="text-xs text-brand-muted">Total Cameras</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-status-online">{online}</div>
          <div className="text-xs text-brand-muted">Recording</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-brand-yellow">{totalStorage} GB</div>
          <div className="text-xs text-brand-muted">Daily Storage</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-white">34%</div>
          <div className="text-xs text-brand-muted">NVR Capacity</div>
        </div>
      </div>

      {/* Camera grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {cameraFeeds.map(cam => (
          <div key={cam.id} className={`bg-brand-card border rounded-xl overflow-hidden transition-colors ${cam.status === 'recording' ? 'border-brand-border hover:border-brand-yellow/30' : 'border-status-offline/30'}`}>
            {/* Feed placeholder */}
            <div className={`aspect-video flex items-center justify-center relative ${cam.status === 'recording' ? 'bg-gradient-to-br from-brand-dark to-brand-card' : 'bg-status-offline/10'}`}>
              {cam.status === 'recording' ? (
                <>
                  <Camera size={28} className="text-brand-muted/30" />
                  <div className="absolute top-2 left-2 flex items-center gap-1">
                    <Circle size={8} className="text-status-offline fill-status-offline animate-pulse" />
                    <span className="text-[9px] text-status-offline font-bold">REC</span>
                  </div>
                  <div className="absolute top-2 right-2 text-[9px] text-brand-muted font-mono">{cam.resolution} {cam.fps}fps</div>
                  <div className="absolute bottom-2 left-2 text-[9px] text-white/70 font-mono">{cam.name}</div>
                </>
              ) : (
                <div className="text-center">
                  <Camera size={28} className="text-status-offline/30 mx-auto mb-1" />
                  <div className="text-[10px] text-status-offline font-bold">OFFLINE</div>
                </div>
              )}
            </div>
            <div className="p-2.5">
              <div className="text-xs font-semibold text-white truncate">{cam.name}</div>
              <div className="text-[10px] text-brand-muted">{cam.location}</div>
              <div className="flex items-center justify-between mt-1.5 text-[10px]">
                <span className="text-brand-muted font-mono">{cam.ip}</span>
                <span className={cam.status === 'recording' ? 'text-status-online' : 'text-status-offline'}>{cam.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* NVR status */}
      <div className="bg-brand-card border border-brand-border rounded-xl p-5">
        <div className="flex items-center gap-3 mb-3">
          <HardDrive size={18} className="text-brand-yellow" />
          <div>
            <h3 className="text-sm font-semibold text-white">UNVR (4-bay) — HQ2-NVR-01</h3>
            <div className="text-[10px] text-brand-muted">10.10.99.5 — 4TB drives, 30-day continuous retention</div>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4 text-center">
          <div><div className="text-lg font-bold text-white">4 TB</div><div className="text-[10px] text-brand-muted">Total Storage</div></div>
          <div><div className="text-lg font-bold text-brand-yellow">1.36 TB</div><div className="text-[10px] text-brand-muted">Used</div></div>
          <div><div className="text-lg font-bold text-status-online">2.64 TB</div><div className="text-[10px] text-brand-muted">Free</div></div>
          <div><div className="text-lg font-bold text-white">22 days</div><div className="text-[10px] text-brand-muted">Est. Remaining</div></div>
        </div>
        <div className="w-full h-2 bg-brand-border rounded-full mt-3 overflow-hidden">
          <div className="h-full bg-brand-yellow rounded-full" style={{ width: '34%' }} />
        </div>
      </div>
    </div>
  );
}
