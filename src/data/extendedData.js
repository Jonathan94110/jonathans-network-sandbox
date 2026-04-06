// Extended mock data for new features

export const topologyNodes = [
  { id: 'internet', type: 'cloud', label: 'Internet / WAN', x: 400, y: 30 },
  { id: 'existing-router', type: 'router', label: 'Existing Floor Router', ip: '10.10.254.1', x: 400, y: 100 },
  { id: 'udm', type: 'gateway', label: 'UDM Pro Max', ip: '10.10.99.1', model: 'UDM-Pro-Max', status: 'online', x: 400, y: 190 },
  { id: 'core-sw', type: 'switch', label: 'HQ2-SW-CORE-01', ip: '10.10.99.2', model: 'USW-Pro-Max-48-PoE', ports: 48, status: 'online', x: 400, y: 280 },
  { id: 'dist-a', type: 'switch', label: 'HQ2-SW-DIST-WEST', ip: '10.10.99.3', model: 'USW-Pro-Max-24-PoE', ports: 24, status: 'online', x: 200, y: 370 },
  { id: 'dist-b', type: 'switch', label: 'HQ2-SW-DIST-EAST', ip: '10.10.99.4', model: 'USW-Pro-Max-24-PoE', ports: 24, status: 'online', x: 600, y: 370 },
  { id: 'unvr', type: 'nvr', label: 'UNVR (4-bay)', ip: '10.10.99.5', model: 'UNVR', status: 'online', x: 400, y: 370 },
];

export const topologyLinks = [
  { from: 'internet', to: 'existing-router', speed: '1 Gbps', type: 'wan' },
  { from: 'existing-router', to: 'udm', speed: '10 Gbps', type: 'fiber', label: '10.10.254.0/30' },
  { from: 'udm', to: 'core-sw', speed: '10 Gbps', type: 'sfp' },
  { from: 'core-sw', to: 'dist-a', speed: '10 Gbps', type: 'sfp' },
  { from: 'core-sw', to: 'dist-b', speed: '10 Gbps', type: 'sfp' },
  { from: 'core-sw', to: 'unvr', speed: '1 Gbps', type: 'ethernet' },
];

export const switchPortData = {
  'core-sw': {
    name: 'HQ2-SW-CORE-01', model: 'USW-Pro-Max-48-PoE', ip: '10.10.99.2',
    totalPoe: 400, usedPoe: 312, uptime: '30d 4h',
    ports: Array.from({ length: 48 }, (_, i) => {
      const p = i + 1;
      if (p <= 5) return { port: p, status: 'up', speed: '1G', vlan: 50, device: `HQ2-CAM-${String(p).padStart(2, '0')}`, poe: 12.5, type: 'PoE' };
      if (p === 6) return { port: p, status: 'down', speed: '-', vlan: null, device: null, poe: 0, type: '-' };
      if (p <= 10) return { port: p, status: 'up', speed: '2.5G', vlan: 99, device: `HQ2-AP-${String(p - 4).padStart(2, '0')}`, poe: 25, type: 'PoE+' };
      if (p <= 12) return { port: p, status: 'up', speed: '1G', vlan: 40, device: p === 11 ? 'Meet-Everest' : 'Meet-Summit', poe: 0, type: '-' };
      if (p <= 30) return { port: p, status: p % 3 === 0 ? 'down' : 'up', speed: '1G', vlan: 10, device: p % 3 === 0 ? null : `DESK-PC-${String(p).padStart(3, '0')}`, poe: 0, type: '-' };
      if (p <= 45) return { port: p, status: p % 4 === 0 ? 'down' : 'up', speed: '1G', vlan: 10, device: p % 4 === 0 ? null : `DESK-PC-${String(p).padStart(3, '0')}`, poe: 0, type: '-' };
      if (p <= 46) return { port: p, status: 'up', speed: '10G', vlan: 'trunk', device: 'SFP+ → DIST-WEST', poe: 0, type: 'SFP+' };
      if (p <= 47) return { port: p, status: 'up', speed: '10G', vlan: 'trunk', device: 'SFP+ → DIST-EAST', poe: 0, type: 'SFP+' };
      return { port: p, status: 'up', speed: '10G', vlan: 'trunk', device: 'SFP+ → Fiber Uplink', poe: 0, type: 'SFP+' };
    }),
  },
  'dist-a': {
    name: 'HQ2-SW-DIST-WEST', model: 'USW-Pro-Max-24-PoE', ip: '10.10.99.3',
    totalPoe: 400, usedPoe: 178, uptime: '30d 4h',
    ports: Array.from({ length: 24 }, (_, i) => {
      const p = i + 1;
      if (p <= 3) return { port: p, status: 'up', speed: '2.5G', vlan: 99, device: `HQ2-AP-${String(p).padStart(2, '0')}`, poe: 25, type: 'PoE+' };
      if (p <= 4) return { port: p, status: 'up', speed: '1G', vlan: 50, device: `HQ2-CAM-${String(p + 2).padStart(2, '0')}`, poe: 12.5, type: 'PoE' };
      if (p <= 18) return { port: p, status: p % 5 === 0 ? 'down' : 'up', speed: '1G', vlan: 10, device: p % 5 === 0 ? null : `DESK-W-${String(p).padStart(2, '0')}`, poe: 0, type: '-' };
      if (p <= 21) return { port: p, status: 'up', speed: '1G', vlan: 40, device: `Room-Panel-W${p - 18}`, poe: 15, type: 'PoE' };
      if (p <= 23) return { port: p, status: 'down', speed: '-', vlan: null, device: null, poe: 0, type: '-' };
      return { port: p, status: 'up', speed: '10G', vlan: 'trunk', device: 'SFP+ → Core', poe: 0, type: 'SFP+' };
    }),
  },
  'dist-b': {
    name: 'HQ2-SW-DIST-EAST', model: 'USW-Pro-Max-24-PoE', ip: '10.10.99.4',
    totalPoe: 400, usedPoe: 195, uptime: '30d 4h',
    ports: Array.from({ length: 24 }, (_, i) => {
      const p = i + 1;
      if (p <= 3) return { port: p, status: 'up', speed: '2.5G', vlan: 99, device: `HQ2-AP-${String(p + 3).padStart(2, '0')}`, poe: 25, type: 'PoE+' };
      if (p <= 5) return { port: p, status: 'up', speed: '1G', vlan: 50, device: `HQ2-CAM-${String(p + 4).padStart(2, '0')}`, poe: 12.5, type: 'PoE' };
      if (p <= 18) return { port: p, status: p % 6 === 0 ? 'down' : 'up', speed: '1G', vlan: 10, device: p % 6 === 0 ? null : `DESK-E-${String(p).padStart(2, '0')}`, poe: 0, type: '-' };
      if (p <= 21) return { port: p, status: 'up', speed: '1G', vlan: 40, device: `Room-Panel-E${p - 18}`, poe: 15, type: 'PoE' };
      if (p <= 23) return { port: p, status: 'down', speed: '-', vlan: null, device: null, poe: 0, type: '-' };
      return { port: p, status: 'up', speed: '10G', vlan: 'trunk', device: 'SFP+ → Core', poe: 0, type: 'SFP+' };
    }),
  },
};

export const idsEvents = [
  { id: 1, timestamp: '2026-04-06T10:01:22', severity: 'critical', category: 'Malware C2', source: '10.10.30.112', destination: '185.220.101.45', country: 'RU', action: 'blocked', signature: 'ET MALWARE Win32/Emotet CnC Activity', vlan: 30 },
  { id: 2, timestamp: '2026-04-06T09:55:10', severity: 'high', category: 'Port Scan', source: '10.10.30.108', destination: '10.10.10.0/24', country: 'Internal', action: 'blocked', signature: 'ET SCAN Nmap SYN Scan Detected', vlan: 30 },
  { id: 3, timestamp: '2026-04-06T09:48:33', severity: 'medium', category: 'SQL Injection', source: '10.10.30.115', destination: '10.10.10.50', country: 'Internal', action: 'blocked', signature: 'ET WEB SQL Injection Attempt', vlan: 30 },
  { id: 4, timestamp: '2026-04-06T09:42:15', severity: 'high', category: 'Brute Force', source: '203.0.113.50', destination: '10.10.99.1', country: 'CN', action: 'blocked', signature: 'ET SSH Brute Force Attempt', vlan: 99 },
  { id: 5, timestamp: '2026-04-06T09:35:00', severity: 'low', category: 'DNS Anomaly', source: '10.10.20.130', destination: '8.8.8.8', country: 'US', action: 'allowed', signature: 'ET DNS Unusual TXT Record Query', vlan: 20 },
  { id: 6, timestamp: '2026-04-06T09:28:44', severity: 'critical', category: 'Ransomware', source: '10.10.30.120', destination: '91.215.85.100', country: 'UA', action: 'blocked', signature: 'ET MALWARE Ransomware Beacon Activity', vlan: 30 },
  { id: 7, timestamp: '2026-04-06T09:20:11', severity: 'medium', category: 'XSS Attempt', source: '10.10.30.105', destination: '10.10.10.25', country: 'Internal', action: 'blocked', signature: 'ET WEB Cross-Site Scripting Attempt', vlan: 30 },
  { id: 8, timestamp: '2026-04-06T09:12:30', severity: 'high', category: 'DDoS', source: '198.51.100.0/24', destination: '10.10.99.1', country: 'Multiple', action: 'blocked', signature: 'ET DOS UDP Flood Inbound', vlan: 99 },
  { id: 9, timestamp: '2026-04-06T09:05:00', severity: 'low', category: 'Policy Violation', source: '10.10.20.145', destination: 'torrent-tracker.net', country: 'NL', action: 'blocked', signature: 'ET P2P BitTorrent Tracker Announce', vlan: 20 },
  { id: 10, timestamp: '2026-04-06T08:58:22', severity: 'medium', category: 'Phishing', source: '10.10.20.112', destination: '104.21.50.100', country: 'US', action: 'blocked', signature: 'ET PHISHING Known Phishing Domain', vlan: 20 },
];

export const threatGeoData = [
  { country: 'Russia', code: 'RU', attacks: 342, blocked: 342 },
  { country: 'China', code: 'CN', attacks: 218, blocked: 218 },
  { country: 'Ukraine', code: 'UA', attacks: 89, blocked: 89 },
  { country: 'United States', code: 'US', attacks: 156, blocked: 142 },
  { country: 'Netherlands', code: 'NL', attacks: 67, blocked: 65 },
  { country: 'Internal', code: 'INT', attacks: 45, blocked: 45 },
];

export const clientFingerprints = [
  { id: 1, mac: 'A4:83:E7:2F:11:AA', hostname: 'JW-MacBook-Pro', ip: '10.10.10.101', type: 'laptop', os: 'macOS 15.3', manufacturer: 'Apple', vlan: 10, ssid: 'CORP-WiFi', band: '6 GHz', signal: -38, firstSeen: '2026-01-15', lastSeen: '2026-04-06T10:05:00', traffic: '4.2 GB' },
  { id: 2, mac: 'F0:18:98:4B:66:DD', hostname: 'iPhone-Sarah', ip: '10.10.20.105', type: 'phone', os: 'iOS 19.2', manufacturer: 'Apple', vlan: 20, ssid: 'CORP-WiFi', band: '5 GHz', signal: -42, firstSeen: '2026-02-01', lastSeen: '2026-04-06T10:03:00', traffic: '1.8 GB' },
  { id: 3, mac: '3C:22:FB:5D:77:EE', hostname: 'Galaxy-S25-Mike', ip: '10.10.20.108', type: 'phone', os: 'Android 16', manufacturer: 'Samsung', vlan: 20, ssid: 'CORP-WiFi', band: '5 GHz', signal: -45, firstSeen: '2026-02-10', lastSeen: '2026-04-06T09:58:00', traffic: '2.1 GB' },
  { id: 4, mac: 'B8:27:EB:3C:44:BB', hostname: 'DESK-PC-042', ip: '10.10.10.102', type: 'desktop', os: 'Windows 11', manufacturer: 'Dell', vlan: 10, ssid: 'Wired', band: '-', signal: null, firstSeen: '2026-01-10', lastSeen: '2026-04-06T10:02:00', traffic: '12.5 GB' },
  { id: 5, mac: '6C:C8:94:8A:AA:BB', hostname: 'Meet-Room-Everest', ip: '10.10.40.101', type: 'iot', os: 'ChromeOS', manufacturer: 'Google', vlan: 40, ssid: 'CORP-IoT', band: '5 GHz', signal: -40, firstSeen: '2026-01-20', lastSeen: '2026-04-06T10:00:00', traffic: '890 MB' },
  { id: 6, mac: '48:A4:72:6E:88:FF', hostname: 'Guest-Laptop-01', ip: '10.10.30.110', type: 'laptop', os: 'Windows 11', manufacturer: 'Lenovo', vlan: 30, ssid: 'CORP-Guest', band: '5 GHz', signal: -52, firstSeen: '2026-04-06', lastSeen: '2026-04-06T09:30:00', traffic: '320 MB' },
  { id: 7, mac: '8F:EC:B6:AC:CC:DD', hostname: 'HQ2-CAM-01', ip: '10.10.50.101', type: 'camera', os: 'UniFi OS', manufacturer: 'Ubiquiti', vlan: 50, ssid: 'Wired', band: '-', signal: null, firstSeen: '2026-01-22', lastSeen: '2026-04-06T10:05:00', traffic: '48.2 GB' },
  { id: 8, mac: 'DC:A6:32:1A:55:CC', hostname: 'Room-Panel-W1', ip: '10.10.40.110', type: 'iot', os: 'Android (Tablet)', manufacturer: 'Logitech', vlan: 40, ssid: 'CORP-IoT', band: '2.4 GHz', signal: -55, firstSeen: '2026-01-25', lastSeen: '2026-04-06T09:50:00', traffic: '45 MB' },
  { id: 9, mac: 'AA:BB:CC:DD:EE:01', hostname: 'Surface-Emily', ip: '10.10.20.120', type: 'laptop', os: 'Windows 11', manufacturer: 'Microsoft', vlan: 20, ssid: 'CORP-WiFi', band: '6 GHz', signal: -36, firstSeen: '2026-03-01', lastSeen: '2026-04-06T09:45:00', traffic: '3.6 GB' },
  { id: 10, mac: 'AA:BB:CC:DD:EE:02', hostname: 'iPad-David', ip: '10.10.20.125', type: 'tablet', os: 'iPadOS 19', manufacturer: 'Apple', vlan: 20, ssid: 'CORP-WiFi', band: '5 GHz', signal: -41, firstSeen: '2026-02-15', lastSeen: '2026-04-06T10:01:00', traffic: '1.2 GB' },
];

export const firmwareData = [
  { device: 'UDM Pro Max', name: 'HQ2-GW-01', current: '4.1.6', latest: '4.1.6', status: 'up-to-date', lastUpdated: '2026-03-20', channel: 'Stable', autoUpdate: false },
  { device: 'USW-Pro-Max-48-PoE', name: 'HQ2-SW-CORE-01', current: '7.1.68', latest: '7.1.68', status: 'up-to-date', lastUpdated: '2026-04-01', channel: 'Stable', autoUpdate: false },
  { device: 'USW-Pro-Max-24-PoE', name: 'HQ2-SW-DIST-WEST', current: '7.1.68', latest: '7.1.68', status: 'up-to-date', lastUpdated: '2026-04-06', channel: 'Stable', autoUpdate: false },
  { device: 'USW-Pro-Max-24-PoE', name: 'HQ2-SW-DIST-EAST', current: '7.1.66', latest: '7.1.68', status: 'update-available', lastUpdated: '2026-03-15', channel: 'Stable', autoUpdate: false },
  { device: 'U7 Pro', name: 'HQ2-AP-01', current: '7.0.92', latest: '7.0.92', status: 'up-to-date', lastUpdated: '2026-03-28', channel: 'Stable', autoUpdate: true },
  { device: 'U7 Pro', name: 'HQ2-AP-02', current: '7.0.92', latest: '7.0.92', status: 'up-to-date', lastUpdated: '2026-03-28', channel: 'Stable', autoUpdate: true },
  { device: 'U7 Pro', name: 'HQ2-AP-03', current: '7.0.92', latest: '7.0.92', status: 'up-to-date', lastUpdated: '2026-03-28', channel: 'Stable', autoUpdate: true },
  { device: 'U7 Pro', name: 'HQ2-AP-04', current: '7.0.92', latest: '7.0.92', status: 'up-to-date', lastUpdated: '2026-03-28', channel: 'Stable', autoUpdate: true },
  { device: 'U7 Pro', name: 'HQ2-AP-05', current: '7.0.92', latest: '7.0.92', status: 'up-to-date', lastUpdated: '2026-03-28', channel: 'Stable', autoUpdate: true },
  { device: 'U7 Pro', name: 'HQ2-AP-06', current: '7.0.92', latest: '7.0.92', status: 'up-to-date', lastUpdated: '2026-03-28', channel: 'Stable', autoUpdate: true },
  { device: 'U7 Pro', name: 'HQ2-AP-07', current: '7.0.90', latest: '7.0.92', status: 'update-available', lastUpdated: '2026-03-10', channel: 'Stable', autoUpdate: true },
  { device: 'U7 Pro', name: 'HQ2-AP-08', current: '7.0.92', latest: '7.0.92', status: 'up-to-date', lastUpdated: '2026-03-28', channel: 'Stable', autoUpdate: true },
  { device: 'G5 Turret Ultra', name: 'HQ2-CAM-01', current: '4.75.62', latest: '4.75.62', status: 'up-to-date', lastUpdated: '2026-03-25', channel: 'Stable', autoUpdate: true },
  { device: 'G5 Turret Ultra', name: 'HQ2-CAM-02 – 10', current: '4.75.62', latest: '4.75.62', status: 'up-to-date', lastUpdated: '2026-03-25', channel: 'Stable', autoUpdate: true },
  { device: 'UNVR', name: 'HQ2-NVR-01', current: '4.1.6', latest: '4.1.6', status: 'up-to-date', lastUpdated: '2026-03-20', channel: 'Stable', autoUpdate: false },
];

export const poeBudgetData = [
  { switch: 'HQ2-SW-CORE-01', model: 'USW-Pro-Max-48-PoE', budget: 400, allocated: 312, devices: [
    { name: 'Cameras (5x)', draw: 62.5, type: 'PoE' },
    { name: 'APs on Core (2x)', draw: 50, type: 'PoE+' },
    { name: 'Meet Devices (2x)', draw: 0, type: 'N/A' },
    { name: 'Spare', draw: 0, type: '-' },
  ]},
  { switch: 'HQ2-SW-DIST-WEST', model: 'USW-Pro-Max-24-PoE', budget: 400, allocated: 178, devices: [
    { name: 'APs (3x)', draw: 75, type: 'PoE+' },
    { name: 'Cameras (1x)', draw: 12.5, type: 'PoE' },
    { name: 'Room Panels (3x)', draw: 45, type: 'PoE' },
    { name: 'Spare', draw: 0, type: '-' },
  ]},
  { switch: 'HQ2-SW-DIST-EAST', model: 'USW-Pro-Max-24-PoE', budget: 400, allocated: 195, devices: [
    { name: 'APs (3x)', draw: 75, type: 'PoE+' },
    { name: 'Cameras (2x)', draw: 25, type: 'PoE' },
    { name: 'Room Panels (3x)', draw: 45, type: 'PoE' },
    { name: 'Spare', draw: 0, type: '-' },
  ]},
];

export const uplinkData = {
  primary: { name: 'Fiber Strand A', type: 'OS2 Single-Mode', connector: 'LC Duplex', speed: '10 Gbps', status: 'active', latency: 0.3, packetLoss: 0, uptime: '30d 4h', sfp: 'SFP+ Port 1', txPower: -2.1, rxPower: -3.4 },
  standby: { name: 'Fiber Strand B', type: 'OS2 Single-Mode', connector: 'LC Duplex', speed: '10 Gbps', status: 'standby', latency: 0.3, packetLoss: 0, uptime: '30d 4h', sfp: 'SFP+ Port 2', txPower: -2.3, rxPower: -3.6 },
  throughputHistory: [
    { time: '06:00', inbound: 80, outbound: 30 },
    { time: '07:00', inbound: 250, outbound: 90 },
    { time: '08:00', inbound: 680, outbound: 240 },
    { time: '09:00', inbound: 1100, outbound: 420 },
    { time: '10:00', inbound: 1350, outbound: 510 },
    { time: '11:00', inbound: 1200, outbound: 460 },
    { time: '12:00', inbound: 750, outbound: 280 },
    { time: '13:00', inbound: 1050, outbound: 400 },
    { time: '14:00', inbound: 1280, outbound: 490 },
    { time: '15:00', inbound: 1100, outbound: 430 },
    { time: '16:00', inbound: 850, outbound: 320 },
    { time: '17:00', inbound: 500, outbound: 180 },
  ],
};

export const cameraFeeds = [
  { id: 'CAM-01', name: 'Main Entrance', location: 'Reception', ip: '10.10.50.101', status: 'recording', resolution: '2K', fps: 30, storage: '4.8 GB/day', retention: '30 days', lastMotion: '2026-04-06T10:02:00' },
  { id: 'CAM-02', name: 'Server Room Door', location: 'Server Room', ip: '10.10.50.102', status: 'recording', resolution: '2K', fps: 30, storage: '3.2 GB/day', retention: '30 days', lastMotion: '2026-04-06T09:15:00' },
  { id: 'CAM-03', name: 'North Corridor', location: 'Central Hall N', ip: '10.10.50.103', status: 'offline', resolution: '-', fps: 0, storage: '-', retention: '-', lastMotion: '-' },
  { id: 'CAM-04', name: 'South Corridor', location: 'Central Hall S', ip: '10.10.50.104', status: 'recording', resolution: '2K', fps: 30, storage: '5.1 GB/day', retention: '30 days', lastMotion: '2026-04-06T10:04:00' },
  { id: 'CAM-05', name: 'Kitchen / Break', location: 'Kitchen', ip: '10.10.50.105', status: 'recording', resolution: '2K', fps: 30, storage: '4.5 GB/day', retention: '30 days', lastMotion: '2026-04-06T10:01:00' },
  { id: 'CAM-06', name: 'East Emergency Exit', location: 'Exit East', ip: '10.10.50.106', status: 'recording', resolution: '2K', fps: 30, storage: '2.1 GB/day', retention: '30 days', lastMotion: '2026-04-06T08:30:00' },
  { id: 'CAM-07', name: 'West Emergency Exit', location: 'Exit West', ip: '10.10.50.107', status: 'recording', resolution: '2K', fps: 30, storage: '1.9 GB/day', retention: '30 days', lastMotion: '2026-04-06T07:45:00' },
  { id: 'CAM-08', name: 'Stairwell Access', location: 'Stairwell', ip: '10.10.50.108', status: 'recording', resolution: '2K', fps: 30, storage: '2.8 GB/day', retention: '30 days', lastMotion: '2026-04-06T09:55:00' },
  { id: 'CAM-09', name: 'NW Desk Overview', location: 'Open Floor NW', ip: '10.10.50.109', status: 'recording', resolution: '2K', fps: 30, storage: '5.5 GB/day', retention: '30 days', lastMotion: '2026-04-06T10:05:00' },
  { id: 'CAM-10', name: 'SE Desk Overview', location: 'Open Floor SE', ip: '10.10.50.110', status: 'recording', resolution: '2K', fps: 30, storage: '5.3 GB/day', retention: '30 days', lastMotion: '2026-04-06T10:04:00' },
];

export const rackUnits = [
  { u: 1, device: 'UDM Pro Max', model: 'UDM-Pro-Max', role: 'Gateway + Controller', status: 'online', ip: '10.10.99.1', power: '45W' },
  { u: 2, device: 'USW-Pro-Max-48-PoE', model: 'Core Switch', role: 'Core Switching + PoE', status: 'online', ip: '10.10.99.2', power: '65W + 312W PoE' },
  { u: 3, device: 'USW-Pro-Max-24-PoE', model: 'Dist Switch A', role: 'West Zone Distribution', status: 'online', ip: '10.10.99.3', power: '40W + 178W PoE' },
  { u: 4, device: 'USW-Pro-Max-24-PoE', model: 'Dist Switch B', role: 'East Zone Distribution', status: 'online', ip: '10.10.99.4', power: '40W + 195W PoE' },
  { u: 5, device: 'UNVR (4-bay)', model: 'NVR', role: 'Camera Recording', status: 'online', ip: '10.10.99.5', power: '30W' },
  { u: 6, device: 'Patch Panel 48-Port', model: 'Patch Panel', role: 'Cable Management', status: 'passive', ip: '-', power: '-' },
];

export const speedTestResults = [
  { id: 1, from: 'VLAN 10 → Internet', download: 945, upload: 890, latency: 4.2, jitter: 0.8, loss: 0, timestamp: '2026-04-06T10:00:00' },
  { id: 2, from: 'VLAN 20 → Internet', download: 920, upload: 870, latency: 5.1, jitter: 1.2, loss: 0, timestamp: '2026-04-06T09:55:00' },
  { id: 3, from: 'VLAN 30 → Internet', download: 25, upload: 25, latency: 6.8, jitter: 1.5, loss: 0, timestamp: '2026-04-06T09:50:00' },
  { id: 4, from: 'VLAN 10 → VLAN 20', download: 2400, upload: 2400, latency: 0.4, jitter: 0.1, loss: 0, timestamp: '2026-04-06T09:45:00' },
  { id: 5, from: 'AP-01 → AP-02', download: 1800, upload: 1750, latency: 1.2, jitter: 0.3, loss: 0, timestamp: '2026-04-06T09:40:00' },
];
