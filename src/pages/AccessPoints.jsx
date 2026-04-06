import { useState } from 'react';
import { Radio, Signal, Thermometer, MapPin } from 'lucide-react';
import { accessPoints, heatmapData } from '../data/networkData';
import StatusBadge from '../components/StatusBadge';

const getHeatColor = (strength) => {
  if (strength >= 90) return 'bg-green-500/80';
  if (strength >= 80) return 'bg-green-400/60';
  if (strength >= 70) return 'bg-yellow-400/60';
  if (strength >= 60) return 'bg-orange-400/60';
  return 'bg-red-500/60';
};

const getHeatBorder = (strength) => {
  if (strength >= 90) return 'border-green-500/40';
  if (strength >= 80) return 'border-green-400/30';
  if (strength >= 70) return 'border-yellow-400/30';
  if (strength >= 60) return 'border-orange-400/30';
  return 'border-red-500/30';
};

export default function AccessPoints() {
  const [view, setView] = useState('list');
  const [selected, setSelected] = useState(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Access Points & Heat Map</h1>
          <p className="text-sm text-brand-muted mt-1">8x Ubiquiti U7 Pro — Wi-Fi 7 (802.11be)</p>
        </div>
        <div className="flex bg-brand-dark border border-brand-border rounded-lg overflow-hidden">
          <button onClick={() => setView('list')} className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${view === 'list' ? 'bg-brand-yellow text-brand-black' : 'text-brand-muted hover:text-white'}`}>
            List View
          </button>
          <button onClick={() => setView('heatmap')} className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${view === 'heatmap' ? 'bg-brand-yellow text-brand-black' : 'text-brand-muted hover:text-white'}`}>
            Heat Map
          </button>
        </div>
      </div>

      {view === 'heatmap' ? (
        <div className="bg-brand-card border border-brand-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Thermometer size={16} className="text-brand-yellow" />
              RF Signal Coverage — Floor 2
            </h3>
            <div className="flex items-center gap-3 text-[10px]">
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-500/80" /> Excellent</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-400/60" /> Good</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-orange-400/60" /> Fair</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-500/60" /> Poor</span>
            </div>
          </div>

          {/* Heat map grid */}
          <div className="grid grid-cols-3 gap-3 max-w-2xl mx-auto">
            {heatmapData.map((cell) => (
              <div
                key={cell.zone}
                className={`relative aspect-square rounded-xl border-2 ${getHeatColor(cell.strength)} ${getHeatBorder(cell.strength)} flex flex-col items-center justify-center cursor-pointer hover:scale-[1.02] transition-transform`}
                onClick={() => setSelected(cell)}
              >
                <Radio size={24} className="text-white/80 mb-2" />
                <span className="text-white font-bold text-lg">{cell.strength}%</span>
                <span className="text-white/70 text-xs mt-1">{cell.zone}</span>
                <span className="text-white/50 text-[10px]">{cell.ap}</span>
              </div>
            ))}
          </div>

          {selected && (
            <div className="mt-4 bg-brand-dark border border-brand-border rounded-lg p-4 max-w-2xl mx-auto">
              <h4 className="text-sm font-semibold text-brand-yellow">{selected.zone} Zone Details</h4>
              <div className="grid grid-cols-3 gap-4 mt-2 text-xs">
                <div><span className="text-brand-muted">Coverage:</span> <span className="text-white">{selected.ap}</span></div>
                <div><span className="text-brand-muted">Signal:</span> <span className="text-white">{selected.strength}%</span></div>
                <div><span className="text-brand-muted">Quality:</span> <span className="text-white">{selected.strength >= 80 ? 'Excellent' : selected.strength >= 70 ? 'Good' : 'Needs Attention'}</span></div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <>
          {/* AP Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {accessPoints.map(ap => (
              <div key={ap.id} className="bg-brand-card border border-brand-border rounded-xl p-5 hover:border-brand-yellow/30 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-yellow/15 flex items-center justify-center">
                      <Radio size={18} className="text-brand-yellow" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{ap.name}</h3>
                      <div className="flex items-center gap-1 text-[10px] text-brand-muted">
                        <MapPin size={10} /> {ap.location}
                      </div>
                    </div>
                  </div>
                  <StatusBadge status={ap.status} />
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-white/[0.03] rounded-lg p-2 text-center">
                    <div className="text-lg font-bold text-white">{ap.clients}</div>
                    <div className="text-[10px] text-brand-muted">Clients</div>
                  </div>
                  <div className="bg-white/[0.03] rounded-lg p-2 text-center">
                    <div className="text-lg font-bold text-white">{ap.signal} dBm</div>
                    <div className="text-[10px] text-brand-muted">Signal</div>
                  </div>
                  <div className="bg-white/[0.03] rounded-lg p-2 text-center">
                    <div className="text-lg font-bold text-white">{ap.load}%</div>
                    <div className="text-[10px] text-brand-muted">Load</div>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between"><span className="text-brand-muted">IP Address</span><span className="text-white font-mono">{ap.ip}</span></div>
                  <div className="flex justify-between"><span className="text-brand-muted">Model</span><span className="text-white">{ap.model}</span></div>
                  <div className="flex justify-between"><span className="text-brand-muted">Channels</span><span className="text-white font-mono">2.4:{ap.channel24} / 5:{ap.channel5} / 6:{ap.channel6}</span></div>
                  <div className="flex justify-between"><span className="text-brand-muted">Switch Port</span><span className="text-white">{ap.switchPort}</span></div>
                  <div className="flex justify-between"><span className="text-brand-muted">PoE Draw</span><span className="text-white">{ap.poe}</span></div>
                  <div className="flex justify-between"><span className="text-brand-muted">Uptime</span><span className="text-white">{ap.uptime}</span></div>
                </div>

                {/* Load bar */}
                <div className="mt-3">
                  <div className="w-full h-1.5 bg-brand-border rounded-full overflow-hidden">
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
        </>
      )}
    </div>
  );
}
