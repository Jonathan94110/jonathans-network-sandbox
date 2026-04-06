import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import AccessPoints from './pages/AccessPoints';
import VlanControls from './pages/VlanControls';
import DhcpManagement from './pages/DhcpManagement';
import Firewall from './pages/Firewall';
import ConferenceRooms from './pages/ConferenceRooms';
import NetworkLogs from './pages/NetworkLogs';
import WifiNetworks from './pages/WifiNetworks';
import UserManagement from './pages/UserManagement';
import Topology from './pages/Topology';
import SwitchPorts from './pages/SwitchPorts';
import SpeedTest from './pages/SpeedTest';
import RackDiagram from './pages/RackDiagram';
import ThreatDashboard from './pages/ThreatDashboard';
import ClientFingerprinting from './pages/ClientFingerprinting';
import CaptivePortal from './pages/CaptivePortal';
import FirmwareManager from './pages/FirmwareManager';
import PoeBudget from './pages/PoeBudget';
import UplinkMonitor from './pages/UplinkMonitor';
import CameraGrid from './pages/CameraGrid';
import PresentationPage from './pages/Presentation';

const pages = {
  'dashboard': Dashboard,
  'topology': Topology,
  'access-points': AccessPoints,
  'switch-ports': SwitchPorts,
  'vlans': VlanControls,
  'dhcp': DhcpManagement,
  'rack': RackDiagram,
  'wifi': WifiNetworks,
  'captive-portal': CaptivePortal,
  'speed-test': SpeedTest,
  'firewall': Firewall,
  'threats': ThreatDashboard,
  'clients': ClientFingerprinting,
  'rooms': ConferenceRooms,
  'cameras': CameraGrid,
  'uplink': UplinkMonitor,
  'logs': NetworkLogs,
  'firmware': FirmwareManager,
  'poe-budget': PoeBudget,
  'users': UserManagement,
  'presentation': PresentationPage,
};

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  const PageComponent = pages[activePage] || Dashboard;

  return (
    <div className="min-h-screen bg-brand-black">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />
      <main className={`transition-all duration-300 ${collapsed ? 'ml-[68px]' : 'ml-[240px]'}`}>
        <div className="p-6 max-w-[1400px]">
          <PageComponent />
        </div>
      </main>
    </div>
  );
}
