import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Wifi, Shield, Monitor, Server, Radio, Camera, Gauge, Download, Users, Cpu, Zap, Network, Globe, ArrowUpDown, ScrollText, Bolt, Fingerprint, ShieldAlert, GitBranch, ToggleRight, HardDrive } from 'lucide-react';

const slides = [
  {
    title: 'Building a Network Sandbox Environment',
    subtitle: 'For Learning & Testing',
    content: 'A browser-based cloud networking switchboard that simulates managing an enterprise Ubiquiti UniFi deployment.',
    footer: 'Jonathan Williams | IT Engineering | 2026',
    type: 'title',
  },
  {
    title: 'The Goal',
    content: 'Create a safe environment to learn and test network administration concepts without touching production equipment.',
    bullets: [
      'No risk to production systems',
      'Hands-on experimentation with real network concepts',
      'Train new IT staff on enterprise infrastructure',
      'Prototype deployments before buying hardware',
    ],
    type: 'content',
  },
  {
    title: 'What I Built',
    content: 'A 20-page cloud networking switchboard demo modeled after a real Ubiquiti UniFi enterprise build-out plan.',
    stats: [
      { label: 'Pages', value: '20', icon: Monitor },
      { label: 'VLANs', value: '6', icon: Network },
      { label: 'Access Points', value: '8', icon: Radio },
      { label: 'Cameras', value: '10', icon: Camera },
    ],
    type: 'stats',
  },
  {
    title: 'Infrastructure Features',
    features: [
      { icon: GitBranch, name: 'Network Topology Map', desc: 'Interactive device hierarchy visualization' },
      { icon: ToggleRight, name: 'Switch Port Manager', desc: 'Visual port grids with VLAN & PoE mapping' },
      { icon: Network, name: 'VLAN Controls', desc: 'Layer 3 segmentation & inter-VLAN routing' },
      { icon: Server, name: 'DHCP Management', desc: 'Lease management & static reservations' },
      { icon: HardDrive, name: 'Rack Diagram', desc: '6U server room layout with environment monitoring' },
    ],
    type: 'features',
  },
  {
    title: 'Wireless Features',
    features: [
      { icon: Wifi, name: 'WiFi Networks', desc: 'Jonathan Prime, Guest Network & CORP-IoT SSIDs' },
      { icon: Globe, name: 'Captive Portal', desc: 'Guest landing page config with live preview' },
      { icon: Gauge, name: 'Speed Test', desc: 'Simulated iPerf3 throughput testing between VLANs' },
    ],
    type: 'features',
  },
  {
    title: 'Security Features',
    features: [
      { icon: Shield, name: 'Firewall Rules', desc: 'Priority ordering, toggles & hit counters' },
      { icon: ShieldAlert, name: 'IDS/IPS Threats', desc: 'Severity filtering, attack origins & signatures' },
      { icon: Fingerprint, name: 'Client Fingerprinting', desc: 'Device type, OS & manufacturer detection' },
    ],
    type: 'features',
  },
  {
    title: 'Monitoring Features',
    features: [
      { icon: Monitor, name: 'Conference Rooms', desc: 'Meet device, camera, display & panel status' },
      { icon: Camera, name: 'Camera Grid', desc: 'UniFi Protect view with REC indicators & NVR stats' },
      { icon: ArrowUpDown, name: 'Uplink Monitor', desc: 'Primary/standby fiber with failover simulation' },
      { icon: ScrollText, name: 'Network Logs', desc: 'Real-time events with category filtering' },
    ],
    type: 'features',
  },
  {
    title: 'Operations Features',
    features: [
      { icon: Download, name: 'Firmware Manager', desc: 'Version tracking & staged rollout simulation' },
      { icon: Bolt, name: 'PoE Budget', desc: 'Per-switch power draw vs capacity calculator' },
      { icon: Users, name: 'User Management', desc: 'Network access control & user profiles' },
    ],
    type: 'features',
  },
  {
    title: 'Learning With AI as a Force Multiplier',
    content: 'Using AI as a study partner and build tool throughout my learning journey.',
    bullets: [
      'Plan real network architectures alongside AI',
      'Generate sandbox environments to pressure-test understanding',
      'Go from concept to working prototype faster',
      'Spend more time experimenting, less time stuck',
      'AI accelerates the learning — it doesn\'t replace it',
    ],
    type: 'content',
  },
  {
    title: 'Why Sandboxes Matter',
    content: 'Whether you\'re studying for network certs, training staff, or prototyping a deployment — sandboxes let you experiment without risk.',
    bullets: [
      'Test VLAN design without affecting production',
      'Practice firewall policies safely',
      'Simulate DHCP scoping and IP conflicts',
      'Learn switch port configuration hands-on',
      'Build confidence before touching real gear',
    ],
    type: 'content',
  },
  {
    title: 'Key Takeaway',
    content: 'The best way to learn networking is by doing.',
    highlight: 'Build the sandbox. Break things. Fix them.',
    footer: 'Jonathan Williams | #Networking #AI #LearningByDoing',
    type: 'closing',
  },
];

export default function Presentation() {
  const [current, setCurrent] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const slide = slides[current];

  const next = () => setCurrent(c => Math.min(c + 1, slides.length - 1));
  const prev = () => setCurrent(c => Math.max(c - 1, 0));

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setFullscreen(true);
    } else {
      document.exitFullscreen();
      setFullscreen(false);
    }
  };

  return (
    <div className={`space-y-4 ${fullscreen ? 'fixed inset-0 z-[100] bg-brand-black p-6 flex flex-col' : ''}`}>
      {!fullscreen && (
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Presentation Mode</h1>
            <p className="text-sm text-brand-muted mt-1">Network Sandbox — LinkedIn Slide Deck</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-brand-muted">{current + 1} / {slides.length}</span>
            <button onClick={toggleFullscreen} className="p-2 rounded-lg bg-brand-card border border-brand-border text-brand-muted hover:text-brand-yellow cursor-pointer">
              <Maximize2 size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Slide */}
      <div className={`bg-brand-card border border-brand-border rounded-2xl overflow-hidden ${fullscreen ? 'flex-1' : 'aspect-video'} flex flex-col`}>
        <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-16 relative">
          {/* Progress bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-brand-border">
            <div className="h-full bg-brand-yellow transition-all duration-300" style={{ width: `${((current + 1) / slides.length) * 100}%` }} />
          </div>

          {slide.type === 'title' && (
            <div className="text-center max-w-3xl">
              <div className="w-16 h-16 rounded-2xl bg-brand-yellow/20 flex items-center justify-center mx-auto mb-6">
                <Zap size={32} className="text-brand-yellow" />
              </div>
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-3">{slide.title}</h2>
              <p className="text-xl lg:text-2xl text-brand-yellow font-medium mb-6">{slide.subtitle}</p>
              <p className="text-sm lg:text-base text-brand-muted max-w-xl mx-auto">{slide.content}</p>
              {slide.footer && <p className="text-xs text-brand-muted/50 mt-8">{slide.footer}</p>}
            </div>
          )}

          {slide.type === 'content' && (
            <div className="max-w-3xl w-full">
              <h2 className="text-2xl lg:text-4xl font-bold text-white mb-4 text-center">{slide.title}</h2>
              <p className="text-sm lg:text-base text-brand-muted text-center mb-8">{slide.content}</p>
              {slide.bullets && (
                <div className="space-y-3 max-w-lg mx-auto">
                  {slide.bullets.map((b, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-brand-yellow/15 text-brand-yellow text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">{i + 1}</span>
                      <span className="text-sm lg:text-base text-white">{b}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {slide.type === 'stats' && (
            <div className="max-w-3xl w-full">
              <h2 className="text-2xl lg:text-4xl font-bold text-white mb-3 text-center">{slide.title}</h2>
              <p className="text-sm lg:text-base text-brand-muted text-center mb-10">{slide.content}</p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {slide.stats.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <div key={i} className="bg-white/[0.03] border border-brand-border rounded-xl p-5 text-center">
                      <Icon size={24} className="mx-auto mb-3 text-brand-yellow" />
                      <div className="text-3xl font-bold text-white">{s.value}</div>
                      <div className="text-xs text-brand-muted mt-1">{s.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {slide.type === 'features' && (
            <div className="max-w-3xl w-full">
              <h2 className="text-2xl lg:text-4xl font-bold text-white mb-8 text-center">{slide.title}</h2>
              <div className="space-y-3">
                {slide.features.map((f, i) => {
                  const Icon = f.icon;
                  return (
                    <div key={i} className="flex items-center gap-4 bg-white/[0.03] border border-brand-border rounded-xl p-4 hover:border-brand-yellow/30 transition-colors">
                      <div className="w-10 h-10 rounded-lg bg-brand-yellow/15 flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-brand-yellow" />
                      </div>
                      <div>
                        <div className="text-sm lg:text-base font-semibold text-white">{f.name}</div>
                        <div className="text-xs lg:text-sm text-brand-muted">{f.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {slide.type === 'closing' && (
            <div className="text-center max-w-3xl">
              <h2 className="text-2xl lg:text-4xl font-bold text-white mb-6">{slide.title}</h2>
              <p className="text-base lg:text-lg text-brand-muted mb-8">{slide.content}</p>
              <div className="inline-block bg-brand-yellow/15 border-2 border-brand-yellow/40 rounded-2xl px-8 py-5">
                <p className="text-xl lg:text-3xl font-bold text-brand-yellow">{slide.highlight}</p>
              </div>
              {slide.footer && <p className="text-xs text-brand-muted/50 mt-10">{slide.footer}</p>}
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button onClick={prev} disabled={current === 0}
          className="flex items-center gap-2 px-4 py-2 bg-brand-card border border-brand-border rounded-lg text-sm text-white hover:border-brand-yellow/30 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed">
          <ChevronLeft size={16} /> Previous
        </button>
        <div className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-all cursor-pointer ${i === current ? 'bg-brand-yellow w-6' : 'bg-brand-border hover:bg-brand-muted'}`} />
          ))}
        </div>
        <button onClick={next} disabled={current === slides.length - 1}
          className="flex items-center gap-2 px-4 py-2 bg-brand-yellow text-brand-black rounded-lg text-sm font-semibold hover:bg-brand-yellow-light cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed">
          Next <ChevronRight size={16} />
        </button>
      </div>

      {fullscreen && (
        <button onClick={toggleFullscreen} className="absolute top-4 right-4 p-2 rounded-lg bg-brand-card border border-brand-border text-brand-muted hover:text-brand-yellow cursor-pointer z-50">
          <Minimize2 size={16} />
        </button>
      )}
    </div>
  );
}
