import {
  LayoutDashboard, Radio, Network, Server, Shield, MonitorSmartphone,
  ScrollText, Wifi, Users, ChevronLeft, ChevronRight, Zap,
  GitBranch, ToggleRight, Gauge, HardDrive, ShieldAlert, Fingerprint,
  Globe, Download, Bolt, ArrowUpDown, Camera, Presentation
} from 'lucide-react';

const navSections = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'topology', label: 'Topology Map', icon: GitBranch },
    ]
  },
  {
    label: 'Infrastructure',
    items: [
      { id: 'access-points', label: 'Access Points', icon: Radio },
      { id: 'switch-ports', label: 'Switch Ports', icon: ToggleRight },
      { id: 'vlans', label: 'VLAN Controls', icon: Network },
      { id: 'dhcp', label: 'DHCP', icon: Server },
      { id: 'rack', label: 'Rack Diagram', icon: HardDrive },
    ]
  },
  {
    label: 'Wireless',
    items: [
      { id: 'wifi', label: 'WiFi Networks', icon: Wifi },
      { id: 'captive-portal', label: 'Captive Portal', icon: Globe },
      { id: 'speed-test', label: 'Speed Test', icon: Gauge },
    ]
  },
  {
    label: 'Security',
    items: [
      { id: 'firewall', label: 'Firewall', icon: Shield },
      { id: 'threats', label: 'IDS/IPS Threats', icon: ShieldAlert },
      { id: 'clients', label: 'Client Fingerprint', icon: Fingerprint },
    ]
  },
  {
    label: 'Monitoring',
    items: [
      { id: 'rooms', label: 'Conference Rooms', icon: MonitorSmartphone },
      { id: 'cameras', label: 'Camera Grid', icon: Camera },
      { id: 'uplink', label: 'Uplink Monitor', icon: ArrowUpDown },
      { id: 'logs', label: 'Network Logs', icon: ScrollText },
    ]
  },
  {
    label: 'Operations',
    items: [
      { id: 'firmware', label: 'Firmware', icon: Download },
      { id: 'poe-budget', label: 'PoE Budget', icon: Bolt },
      { id: 'users', label: 'User Management', icon: Users },
      { id: 'presentation', label: 'Presentation', icon: Presentation },
    ]
  },
];

export default function Sidebar({ activePage, setActivePage, collapsed, setCollapsed }) {
  return (
    <aside className={`fixed left-0 top-0 h-screen bg-brand-dark border-r border-brand-border flex flex-col z-50 transition-all duration-300 ${collapsed ? 'w-[68px]' : 'w-[240px]'}`}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-14 border-b border-brand-border shrink-0">
        <div className="w-8 h-8 rounded-lg bg-brand-yellow flex items-center justify-center shrink-0">
          <Zap size={18} className="text-brand-black" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <div className="text-sm font-bold text-white whitespace-nowrap">NetSwitch</div>
            <div className="text-[10px] text-brand-muted whitespace-nowrap">Cloud Controller</div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-2 px-2 overflow-y-auto">
        {navSections.map((section) => (
          <div key={section.label} className="mb-2">
            {!collapsed && (
              <div className="px-3 py-1.5 text-[9px] font-bold text-brand-muted/60 uppercase tracking-widest">{section.label}</div>
            )}
            {collapsed && <div className="h-px bg-brand-border/50 mx-2 my-1" />}
            {section.items.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg mb-px transition-all text-left cursor-pointer
                    ${active
                      ? 'bg-brand-yellow/15 text-brand-yellow border border-brand-yellow/30'
                      : 'text-brand-muted hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon size={15} className="shrink-0" />
                  {!collapsed && <span className="text-[12px] font-medium whitespace-nowrap">{item.label}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center h-10 border-t border-brand-border text-brand-muted hover:text-white transition-colors cursor-pointer"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </aside>
  );
}
