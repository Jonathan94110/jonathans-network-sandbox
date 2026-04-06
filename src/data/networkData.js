// Mock data based on Jonathan Williams' Ubiquiti Network Build-Out Plan

export const accessPoints = [
  { id: 'AP-01', name: 'HQ2-AP-01', location: 'NW Open Desks', model: 'U7 Pro', ip: '10.10.99.11', status: 'online', clients: 47, channel24: 1, channel5: 36, channel6: 1, signal: -42, uptime: '14d 7h', load: 62, switchPort: 'SW-A Port 1', poe: '24W' },
  { id: 'AP-02', name: 'HQ2-AP-02', location: 'NE Open Desks', model: 'U7 Pro', ip: '10.10.99.12', status: 'online', clients: 53, channel24: 6, channel5: 52, channel6: 65, signal: -38, uptime: '14d 7h', load: 71, switchPort: 'SW-B Port 1', poe: '26W' },
  { id: 'AP-03', name: 'HQ2-AP-03', location: 'Central Corridor', model: 'U7 Pro', ip: '10.10.99.13', status: 'online', clients: 31, channel24: 11, channel5: 100, channel6: 129, signal: -45, uptime: '14d 7h', load: 41, switchPort: 'Core Port 10', poe: '22W' },
  { id: 'AP-04', name: 'HQ2-AP-04', location: 'SW Open Desks', model: 'U7 Pro', ip: '10.10.99.14', status: 'online', clients: 44, channel24: 1, channel5: 116, channel6: 193, signal: -40, uptime: '14d 7h', load: 58, switchPort: 'SW-A Port 2', poe: '25W' },
  { id: 'AP-05', name: 'HQ2-AP-05', location: 'SE Open Desks', model: 'U7 Pro', ip: '10.10.99.15', status: 'online', clients: 51, channel24: 6, channel5: 132, channel6: 1, signal: -39, uptime: '14d 7h', load: 68, switchPort: 'SW-B Port 2', poe: '27W' },
  { id: 'AP-06', name: 'HQ2-AP-06', location: 'East Conf Rooms', model: 'U7 Pro', ip: '10.10.99.16', status: 'online', clients: 18, channel24: 11, channel5: 149, channel6: 65, signal: -48, uptime: '14d 7h', load: 24, switchPort: 'SW-B Port 3', poe: '21W' },
  { id: 'AP-07', name: 'HQ2-AP-07', location: 'West Conf Rooms', model: 'U7 Pro', ip: '10.10.99.17', status: 'degraded', clients: 12, channel24: 1, channel5: 36, channel6: 129, signal: -62, uptime: '2d 3h', load: 16, switchPort: 'SW-A Port 3', poe: '23W' },
  { id: 'AP-08', name: 'HQ2-AP-08', location: 'Kitchen / Break', model: 'U7 Pro', ip: '10.10.99.18', status: 'online', clients: 14, channel24: 6, channel5: 52, channel6: 193, signal: -44, uptime: '14d 7h', load: 19, switchPort: 'Core Port 11', poe: '20W' },
];

export const vlans = [
  { id: 10, name: 'Corporate', subnet: '10.10.10.0/24', gateway: '10.10.10.1', dhcpRange: '10.10.10.100 - .250', purpose: 'Wired workstations', activeHosts: 42, color: '#FFD600' },
  { id: 20, name: 'Wi-Fi Corp', subnet: '10.10.20.0/24', gateway: '10.10.20.1', dhcpRange: '10.10.20.100 - .250', purpose: 'Employee wireless', activeHosts: 187, color: '#00E676' },
  { id: 30, name: 'Guest', subnet: '10.10.30.0/24', gateway: '10.10.30.1', dhcpRange: '10.10.30.100 - .250', purpose: 'Visitor internet-only', activeHosts: 23, color: '#FF9800' },
  { id: 40, name: 'IoT / AV', subnet: '10.10.40.0/24', gateway: '10.10.40.1', dhcpRange: '10.10.40.100 - .200', purpose: 'Meet rooms, panels', activeHosts: 18, color: '#2196F3' },
  { id: 50, name: 'Surveillance', subnet: '10.10.50.0/24', gateway: '10.10.50.1', dhcpRange: '10.10.50.100 - .150', purpose: 'UniFi Protect cameras', activeHosts: 10, color: '#FF5252' },
  { id: 99, name: 'Management', subnet: '10.10.99.0/24', gateway: '10.10.99.1', dhcpRange: 'Static only', purpose: 'Switches, APs, UDM', activeHosts: 21, color: '#9C27B0' },
];

export const dhcpLeases = [
  { ip: '10.10.10.101', mac: 'A4:83:E7:2F:11:AA', hostname: 'JW-MacBook-Pro', vlan: 10, expires: '2026-04-06T18:30:00', status: 'active', type: 'dynamic' },
  { ip: '10.10.10.102', mac: 'B8:27:EB:3C:44:BB', hostname: 'DESK-PC-042', vlan: 10, expires: '2026-04-06T20:15:00', status: 'active', type: 'dynamic' },
  { ip: '10.10.10.103', mac: 'DC:A6:32:1A:55:CC', hostname: 'DESK-PC-043', vlan: 10, expires: '2026-04-06T19:45:00', status: 'active', type: 'dynamic' },
  { ip: '10.10.20.105', mac: 'F0:18:98:4B:66:DD', hostname: 'iPhone-Sarah', vlan: 20, expires: '2026-04-06T22:00:00', status: 'active', type: 'dynamic' },
  { ip: '10.10.20.108', mac: '3C:22:FB:5D:77:EE', hostname: 'Galaxy-S25-Mike', vlan: 20, expires: '2026-04-06T21:30:00', status: 'active', type: 'dynamic' },
  { ip: '10.10.30.110', mac: '48:A4:72:6E:88:FF', hostname: 'Guest-Laptop-01', vlan: 30, expires: '2026-04-06T16:00:00', status: 'active', type: 'dynamic' },
  { ip: '10.10.30.112', mac: '5A:B6:83:7F:99:AA', hostname: 'Guest-Phone-03', vlan: 30, expires: '2026-04-06T14:30:00', status: 'expired', type: 'dynamic' },
  { ip: '10.10.40.101', mac: '6C:C8:94:8A:AA:BB', hostname: 'Meet-Room-Everest', vlan: 40, expires: 'N/A', status: 'active', type: 'static' },
  { ip: '10.10.40.102', mac: '7E:DA:A5:9B:BB:CC', hostname: 'Meet-Room-Summit', vlan: 40, expires: 'N/A', status: 'active', type: 'static' },
  { ip: '10.10.50.101', mac: '8F:EC:B6:AC:CC:DD', hostname: 'HQ2-CAM-01', vlan: 50, expires: 'N/A', status: 'active', type: 'static' },
  { ip: '10.10.99.2', mac: 'AA:11:22:33:44:55', hostname: 'HQ2-SW-CORE-01', vlan: 99, expires: 'N/A', status: 'active', type: 'static' },
  { ip: '10.10.99.11', mac: 'BB:22:33:44:55:66', hostname: 'HQ2-AP-01', vlan: 99, expires: 'N/A', status: 'active', type: 'static' },
];

export const firewallRules = [
  { id: 1, name: 'Guest Isolation', source: 'VLAN 30 (Guest)', destination: 'RFC1918 (All Internal)', action: 'BLOCK', ports: 'All', enabled: true, hits: 14823, priority: 1 },
  { id: 2, name: 'Guest Internet', source: 'VLAN 30 (Guest)', destination: 'Internet (WAN)', action: 'ALLOW', ports: 'HTTP/HTTPS/DNS', enabled: true, hits: 89421, priority: 2 },
  { id: 3, name: 'Camera to NVR', source: 'VLAN 50 (Surveillance)', destination: '10.10.99.5 (NVR)', action: 'ALLOW', ports: 'TCP 7443, 7447', enabled: true, hits: 245890, priority: 3 },
  { id: 4, name: 'Camera Isolation', source: 'VLAN 50 (Surveillance)', destination: 'Any Other VLAN', action: 'BLOCK', ports: 'All', enabled: true, hits: 3241, priority: 4 },
  { id: 5, name: 'Meet Cloud Access', source: 'VLAN 40 (IoT/AV)', destination: 'Internet (WAN)', action: 'ALLOW', ports: 'HTTPS', enabled: true, hits: 56732, priority: 5 },
  { id: 6, name: 'IoT Isolation', source: 'VLAN 40 (IoT/AV)', destination: 'VLAN 10, 20 (Corp)', action: 'BLOCK', ports: 'All', enabled: true, hits: 892, priority: 6 },
  { id: 7, name: 'Management Access', source: 'VLAN 99 (Mgmt)', destination: 'All VLANs', action: 'ALLOW', ports: 'SSH, HTTPS, SNMP', enabled: true, hits: 12456, priority: 7 },
  { id: 8, name: 'Corp Internet', source: 'VLAN 10, 20 (Corp)', destination: 'Internet (WAN)', action: 'ALLOW', ports: 'All', enabled: true, hits: 1245678, priority: 8 },
];

export const conferenceRooms = [
  { id: 'CR-01', name: 'Everest', type: 'Large', capacity: 12, floor: '2nd', meetDevice: 'online', camera: 'online', display: 'online', bookingPanel: 'online', currentMeeting: 'Q2 Planning', meetingEnd: '11:30 AM', occupancy: 8 },
  { id: 'CR-02', name: 'Summit', type: 'Large', capacity: 12, floor: '2nd', meetDevice: 'online', camera: 'online', display: 'online', bookingPanel: 'online', currentMeeting: null, meetingEnd: null, occupancy: 0 },
  { id: 'CR-03', name: 'Cascade', type: 'Large', capacity: 8, floor: '2nd', meetDevice: 'online', camera: 'online', display: 'offline', bookingPanel: 'online', currentMeeting: 'Design Review', meetingEnd: '10:45 AM', occupancy: 5 },
  { id: 'CR-04', name: 'Alpine', type: 'Large', capacity: 8, floor: '2nd', meetDevice: 'online', camera: 'offline', display: 'online', bookingPanel: 'online', currentMeeting: null, meetingEnd: null, occupancy: 0 },
  { id: 'CR-05', name: 'Ridge', type: 'Small', capacity: 4, floor: '2nd', meetDevice: 'online', camera: 'online', display: 'online', bookingPanel: 'online', currentMeeting: '1:1 Standup', meetingEnd: '10:15 AM', occupancy: 2 },
  { id: 'CR-06', name: 'Peak', type: 'Small', capacity: 4, floor: '2nd', meetDevice: 'online', camera: 'online', display: 'online', bookingPanel: 'offline', currentMeeting: null, meetingEnd: null, occupancy: 0 },
  { id: 'CR-07', name: 'Crest', type: 'Huddle', capacity: 2, floor: '2nd', meetDevice: 'online', camera: 'online', display: 'online', bookingPanel: 'online', currentMeeting: 'Quick Sync', meetingEnd: '10:30 AM', occupancy: 2 },
  { id: 'CR-08', name: 'Bluff', type: 'Huddle', capacity: 2, floor: '2nd', meetDevice: 'offline', camera: 'online', display: 'online', bookingPanel: 'online', currentMeeting: null, meetingEnd: null, occupancy: 0 },
];

export const networkLogs = [
  { id: 1, timestamp: '2026-04-06T10:02:14', level: 'error', source: 'HQ2-AP-07', message: 'High packet loss detected on 5GHz radio (channel 36) - 12.4% loss rate', category: 'wireless' },
  { id: 2, timestamp: '2026-04-06T10:01:55', level: 'warning', source: 'HQ2-SW-CORE-01', message: 'PoE budget utilization at 78% on ports 1-24', category: 'switching' },
  { id: 3, timestamp: '2026-04-06T09:58:30', level: 'info', source: 'UDM-Pro-Max', message: 'IDS/IPS: Blocked suspicious outbound connection from 10.10.30.112 to known malware C2', category: 'security' },
  { id: 4, timestamp: '2026-04-06T09:55:12', level: 'success', source: 'HQ2-CAM-08', message: 'Camera reconnected after firmware update - recording resumed', category: 'surveillance' },
  { id: 5, timestamp: '2026-04-06T09:50:44', level: 'error', source: 'HQ2-CAM-03', message: 'Camera offline - no PoE power detected on Core Port 5', category: 'surveillance' },
  { id: 6, timestamp: '2026-04-06T09:48:22', level: 'info', source: 'UDM-Pro-Max', message: 'DHCP lease renewed for 10.10.20.105 (iPhone-Sarah) on VLAN 20', category: 'dhcp' },
  { id: 7, timestamp: '2026-04-06T09:45:10', level: 'warning', source: 'HQ2-AP-02', message: 'Client density threshold exceeded - 53 clients (recommended max: 50)', category: 'wireless' },
  { id: 8, timestamp: '2026-04-06T09:42:00', level: 'success', source: 'Fiber Uplink', message: 'Primary fiber link healthy - latency 0.3ms, 0% packet loss', category: 'uplink' },
  { id: 9, timestamp: '2026-04-06T09:38:15', level: 'info', source: 'UDM-Pro-Max', message: 'Guest captive portal: 3 new devices authenticated in last 15 minutes', category: 'wireless' },
  { id: 10, timestamp: '2026-04-06T09:35:00', level: 'error', source: 'CR-03 Display', message: 'Conference room Cascade - Display not responding to CEC commands', category: 'av' },
  { id: 11, timestamp: '2026-04-06T09:30:45', level: 'success', source: 'HQ2-SW-DIST-WEST-01', message: 'Firmware update completed successfully - v7.1.68', category: 'switching' },
  { id: 12, timestamp: '2026-04-06T09:25:33', level: 'warning', source: 'UDM-Pro-Max', message: 'Firewall: 142 blocked intrusion attempts from guest VLAN in last hour', category: 'security' },
  { id: 13, timestamp: '2026-04-06T09:20:00', level: 'info', source: 'UNVR', message: 'Storage utilization at 34% - estimated 22 days remaining at current rate', category: 'surveillance' },
  { id: 14, timestamp: '2026-04-06T09:15:18', level: 'success', source: 'HQ2-AP-01', message: 'Band steering moved 8 clients from 2.4GHz to 5GHz successfully', category: 'wireless' },
  { id: 15, timestamp: '2026-04-06T09:10:05', level: 'error', source: 'Room Panel', message: 'Booking panel for room Peak (CR-06) lost network connectivity', category: 'av' },
];

export const wifiNetworks = [
  {
    id: 'ssid-1',
    name: 'Jonathan Prime',
    ssid: 'CORP-WiFi',
    vlan: 20,
    security: 'WPA3-Enterprise (802.1X)',
    bands: '2.4 / 5 / 6 GHz',
    visible: true,
    enabled: true,
    clients: 187,
    bandwidth: '2.4 Gbps',
    description: 'Primary employee network with RADIUS authentication',
    bandSteering: true,
    minRssi: -70,
  },
  {
    id: 'ssid-2',
    name: 'Guest Network',
    ssid: 'CORP-Guest',
    vlan: 30,
    security: 'WPA3-Personal + Captive Portal',
    bands: '2.4 / 5 GHz',
    visible: true,
    enabled: true,
    clients: 23,
    bandwidth: '25 Mbps cap',
    description: 'Visitor internet-only with 8-hour session limit',
    bandSteering: false,
    minRssi: -75,
  },
  {
    id: 'ssid-3',
    name: 'CORP-IoT',
    ssid: 'CORP-IoT',
    vlan: 40,
    security: 'WPA3-Personal (PPSK)',
    bands: '2.4 / 5 GHz',
    visible: false,
    enabled: true,
    clients: 18,
    bandwidth: '1 Gbps',
    description: 'Hidden SSID for Meet devices and room panels',
    bandSteering: false,
    minRssi: -80,
  },
];

export const users = [
  { id: 1, name: 'Jonathan Williams', email: 'j.williams@corp.com', role: 'Network Admin', department: 'IT Engineering', network: 'Jonathan Prime', status: 'active', devices: 3, lastSeen: '2026-04-06T10:05:00' },
  { id: 2, name: 'Sarah Chen', email: 's.chen@corp.com', role: 'User', department: 'Design', network: 'Jonathan Prime', status: 'active', devices: 2, lastSeen: '2026-04-06T10:03:00' },
  { id: 3, name: 'Mike Thompson', email: 'm.thompson@corp.com', role: 'User', department: 'Engineering', network: 'Jonathan Prime', status: 'active', devices: 2, lastSeen: '2026-04-06T09:58:00' },
  { id: 4, name: 'Emily Rodriguez', email: 'e.rodriguez@corp.com', role: 'User', department: 'Marketing', network: 'Jonathan Prime', status: 'active', devices: 1, lastSeen: '2026-04-06T09:45:00' },
  { id: 5, name: 'David Park', email: 'd.park@corp.com', role: 'IT Support', department: 'IT Engineering', network: 'Jonathan Prime', status: 'active', devices: 4, lastSeen: '2026-04-06T10:01:00' },
  { id: 6, name: 'Lisa Wang', email: 'l.wang@corp.com', role: 'User', department: 'Sales', network: 'Jonathan Prime', status: 'inactive', devices: 1, lastSeen: '2026-04-05T17:30:00' },
  { id: 7, name: 'Guest - Alex Visitor', email: 'alex@external.com', role: 'Guest', department: 'External', network: 'Guest Network', status: 'active', devices: 1, lastSeen: '2026-04-06T09:30:00' },
  { id: 8, name: 'Guest - Jordan Client', email: 'jordan@client.com', role: 'Guest', department: 'External', network: 'Guest Network', status: 'active', devices: 1, lastSeen: '2026-04-06T08:45:00' },
];

export const trafficData = [
  { time: '06:00', download: 120, upload: 45, clients: 12 },
  { time: '07:00', download: 340, upload: 110, clients: 35 },
  { time: '08:00', download: 890, upload: 320, clients: 128 },
  { time: '09:00', download: 1450, upload: 580, clients: 245 },
  { time: '10:00', download: 1680, upload: 620, clients: 270 },
  { time: '11:00', download: 1520, upload: 590, clients: 258 },
  { time: '12:00', download: 980, upload: 380, clients: 190 },
  { time: '13:00', download: 1350, upload: 520, clients: 240 },
  { time: '14:00', download: 1580, upload: 610, clients: 265 },
  { time: '15:00', download: 1420, upload: 560, clients: 252 },
  { time: '16:00', download: 1100, upload: 430, clients: 210 },
  { time: '17:00', download: 650, upload: 240, clients: 95 },
];

export const heatmapData = [
  // Grid cells: row, col, signal strength
  { zone: 'NW Desks', x: 1, y: 1, strength: 92, ap: 'AP-01' },
  { zone: 'N Corridor', x: 2, y: 1, strength: 78, ap: 'AP-01/03' },
  { zone: 'NE Desks', x: 3, y: 1, strength: 95, ap: 'AP-02' },
  { zone: 'W Conf', x: 1, y: 2, strength: 65, ap: 'AP-07' },
  { zone: 'Central', x: 2, y: 2, strength: 88, ap: 'AP-03' },
  { zone: 'E Conf', x: 3, y: 2, strength: 85, ap: 'AP-06' },
  { zone: 'SW Desks', x: 1, y: 3, strength: 90, ap: 'AP-04' },
  { zone: 'Kitchen', x: 2, y: 3, strength: 82, ap: 'AP-08' },
  { zone: 'SE Desks', x: 3, y: 3, strength: 93, ap: 'AP-05' },
];

export const switchPorts = {
  core: { name: 'HQ2-SW-CORE-01', model: 'USW-Pro-Max-48-PoE', ip: '10.10.99.2', ports: 48, poeBudget: 400, poeUsed: 312, uptime: '30d 4h' },
  distA: { name: 'HQ2-SW-DIST-WEST-01', model: 'USW-Pro-Max-24-PoE', ip: '10.10.99.3', ports: 24, poeBudget: 400, poeUsed: 178, uptime: '30d 4h' },
  distB: { name: 'HQ2-SW-DIST-EAST-01', model: 'USW-Pro-Max-24-PoE', ip: '10.10.99.4', ports: 24, poeBudget: 400, poeUsed: 195, uptime: '30d 4h' },
};
