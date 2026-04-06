import { MonitorSmartphone, Video, Monitor, LayoutGrid, Users, Clock, Wifi, WifiOff } from 'lucide-react';
import { conferenceRooms } from '../data/networkData';
import StatusBadge from '../components/StatusBadge';

const DeviceIcon = ({ status, icon: Icon, label }) => (
  <div className="flex items-center gap-1.5" title={label}>
    <Icon size={13} className={status === 'online' ? 'text-status-online' : 'text-status-offline'} />
    <span className={`text-[10px] ${status === 'online' ? 'text-status-online' : 'text-status-offline'}`}>{label}</span>
  </div>
);

export default function ConferenceRooms() {
  const online = conferenceRooms.filter(r => {
    return r.meetDevice === 'online' && r.camera === 'online' && r.display === 'online' && r.bookingPanel === 'online';
  }).length;
  const issues = conferenceRooms.length - online;
  const inUse = conferenceRooms.filter(r => r.currentMeeting).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Conference Rooms</h1>
        <p className="text-sm text-brand-muted mt-1">Google Meet Rooms, displays, cameras & booking panels</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{conferenceRooms.length}</div>
          <div className="text-xs text-brand-muted">Total Rooms</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-brand-yellow">{inUse}</div>
          <div className="text-xs text-brand-muted">In Use</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-status-online">{online}</div>
          <div className="text-xs text-brand-muted">All Devices Online</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-status-offline">{issues}</div>
          <div className="text-xs text-brand-muted">Has Issues</div>
        </div>
      </div>

      {/* Room cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {conferenceRooms.map(room => {
          const allOnline = room.meetDevice === 'online' && room.camera === 'online' && room.display === 'online' && room.bookingPanel === 'online';
          return (
            <div key={room.id} className={`bg-brand-card border rounded-xl p-5 transition-colors ${room.currentMeeting ? 'border-brand-yellow/40' : allOnline ? 'border-brand-border' : 'border-status-offline/30'}`}>
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${room.currentMeeting ? 'bg-brand-yellow/15' : 'bg-white/5'}`}>
                    <MonitorSmartphone size={20} className={room.currentMeeting ? 'text-brand-yellow' : 'text-brand-muted'} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">{room.name}</h3>
                    <div className="flex items-center gap-2 text-[10px] text-brand-muted">
                      <span>{room.type}</span>
                      <span>|</span>
                      <Users size={10} /> {room.capacity} seats
                    </div>
                  </div>
                </div>
                {room.currentMeeting ? (
                  <div className="px-3 py-1 rounded-full bg-brand-yellow/15 border border-brand-yellow/30 text-brand-yellow text-xs font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow animate-pulse" />
                    In Use
                  </div>
                ) : (
                  <div className="px-3 py-1 rounded-full bg-white/5 border border-brand-border text-brand-muted text-xs font-medium">
                    Available
                  </div>
                )}
              </div>

              {/* Meeting info */}
              {room.currentMeeting && (
                <div className="bg-brand-yellow/5 border border-brand-yellow/20 rounded-lg p-3 mb-4">
                  <div className="text-sm font-medium text-white">{room.currentMeeting}</div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-brand-muted">
                    <span className="flex items-center gap-1"><Clock size={10} /> Until {room.meetingEnd}</span>
                    <span className="flex items-center gap-1"><Users size={10} /> {room.occupancy}/{room.capacity}</span>
                  </div>
                </div>
              )}

              {/* Device status grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className={`p-3 rounded-lg border ${room.meetDevice === 'online' ? 'bg-status-online/5 border-status-online/20' : 'bg-status-offline/5 border-status-offline/20'}`}>
                  <DeviceIcon status={room.meetDevice} icon={Video} label="Meet Device" />
                </div>
                <div className={`p-3 rounded-lg border ${room.camera === 'online' ? 'bg-status-online/5 border-status-online/20' : 'bg-status-offline/5 border-status-offline/20'}`}>
                  <DeviceIcon status={room.camera} icon={Video} label="PTZ Camera" />
                </div>
                <div className={`p-3 rounded-lg border ${room.display === 'online' ? 'bg-status-online/5 border-status-online/20' : 'bg-status-offline/5 border-status-offline/20'}`}>
                  <DeviceIcon status={room.display} icon={Monitor} label="Display" />
                </div>
                <div className={`p-3 rounded-lg border ${room.bookingPanel === 'online' ? 'bg-status-online/5 border-status-online/20' : 'bg-status-offline/5 border-status-offline/20'}`}>
                  <DeviceIcon status={room.bookingPanel} icon={LayoutGrid} label="Booking Panel" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
