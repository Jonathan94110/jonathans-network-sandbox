import { Globe, Server, Router, HardDrive, Wifi, Database } from 'lucide-react';
import { topologyNodes, topologyLinks } from '../data/extendedData';

const iconMap = {
  cloud: Globe, gateway: Router, switch: Server, router: Router, nvr: Database, ap: Wifi,
};

const statusColor = { online: 'border-status-online', offline: 'border-status-offline', standby: 'border-brand-yellow' };

export default function Topology() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Network Topology</h1>
        <p className="text-sm text-brand-muted mt-1">UDM Pro Max → Core Switch → Distribution → Endpoints</p>
      </div>

      {/* Interactive topology */}
      <div className="bg-brand-card border border-brand-border rounded-xl p-6 relative overflow-hidden" style={{ minHeight: 520 }}>
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ minHeight: 520 }}>
          {topologyLinks.map((link, i) => {
            const from = topologyNodes.find(n => n.id === link.from);
            const to = topologyNodes.find(n => n.id === link.to);
            if (!from || !to) return null;
            return (
              <g key={i}>
                <line x1={from.x} y1={from.y + 25} x2={to.x} y2={to.y - 5} stroke="#FFD600" strokeWidth="2" strokeOpacity="0.3" strokeDasharray={link.type === 'fiber' ? '8 4' : 'none'} />
                <text x={(from.x + to.x) / 2 + 10} y={(from.y + to.y) / 2 + 10} fill="#888" fontSize="10" textAnchor="middle">{link.speed}</text>
              </g>
            );
          })}
        </svg>

        {topologyNodes.map(node => {
          const Icon = iconMap[node.type] || Server;
          return (
            <div key={node.id} className="absolute" style={{ left: node.x - 60, top: node.y - 20, width: 120 }}>
              <div className={`bg-brand-dark border-2 ${statusColor[node.status] || 'border-brand-border'} rounded-xl p-3 text-center hover:scale-105 transition-transform cursor-pointer`}>
                <Icon size={20} className="mx-auto text-brand-yellow mb-1" />
                <div className="text-[10px] font-bold text-white truncate">{node.label}</div>
                {node.ip && <div className="text-[9px] text-brand-muted font-mono">{node.ip}</div>}
                {node.model && <div className="text-[9px] text-brand-muted">{node.model}</div>}
              </div>
            </div>
          );
        })}

        {/* AP & Camera endpoints below dist switches */}
        <div className="absolute flex gap-3" style={{ left: 80, top: 440 }}>
          {['AP-01', 'AP-04', 'AP-07'].map(ap => (
            <div key={ap} className="bg-brand-dark border border-status-online rounded-lg p-2 text-center w-20">
              <Wifi size={12} className="mx-auto text-brand-yellow mb-0.5" />
              <div className="text-[9px] text-white">{ap}</div>
            </div>
          ))}
          {['CAM-06', 'CAM-07'].map(cam => (
            <div key={cam} className="bg-brand-dark border border-status-online rounded-lg p-2 text-center w-20">
              <HardDrive size={12} className="mx-auto text-blue-400 mb-0.5" />
              <div className="text-[9px] text-white">{cam}</div>
            </div>
          ))}
        </div>
        <div className="absolute flex gap-3" style={{ left: 480, top: 440 }}>
          {['AP-02', 'AP-05', 'AP-06'].map(ap => (
            <div key={ap} className="bg-brand-dark border border-status-online rounded-lg p-2 text-center w-20">
              <Wifi size={12} className="mx-auto text-brand-yellow mb-0.5" />
              <div className="text-[9px] text-white">{ap}</div>
            </div>
          ))}
          {['CAM-09', 'CAM-10'].map(cam => (
            <div key={cam} className="bg-brand-dark border border-status-online rounded-lg p-2 text-center w-20">
              <HardDrive size={12} className="mx-auto text-blue-400 mb-0.5" />
              <div className="text-[9px] text-white">{cam}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 text-xs text-brand-muted">
        <span className="flex items-center gap-2"><span className="w-6 h-0.5 bg-brand-yellow/30 inline-block" /> Ethernet</span>
        <span className="flex items-center gap-2"><span className="w-6 h-0.5 bg-brand-yellow/30 inline-block" style={{ borderTop: '2px dashed #FFD60050' }} /> Fiber</span>
        <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full border-2 border-status-online" /> Online</span>
        <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full border-2 border-status-offline" /> Offline</span>
      </div>
    </div>
  );
}
