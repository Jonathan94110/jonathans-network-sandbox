import { useState } from 'react';
import { Users, Plus, Search, Shield, Laptop, Clock, Trash2, Edit3 } from 'lucide-react';
import { users } from '../data/networkData';
import StatusBadge from '../components/StatusBadge';

export default function UserManagement() {
  const [userList, setUserList] = useState(users);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'User', department: '', network: 'Jonathan Prime' });

  const filtered = userList
    .filter(u => roleFilter === 'all' || u.role === roleFilter)
    .filter(u => !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) return;
    setUserList([...userList, {
      ...newUser,
      id: userList.length + 1,
      status: 'active',
      devices: 0,
      lastSeen: new Date().toISOString(),
    }]);
    setNewUser({ name: '', email: '', role: 'User', department: '', network: 'Jonathan Prime' });
    setShowAdd(false);
  };

  const removeUser = (id) => {
    setUserList(userList.filter(u => u.id !== id));
  };

  const roles = ['all', ...new Set(users.map(u => u.role))];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">User Management</h1>
          <p className="text-sm text-brand-muted mt-1">Network user profiles & access control</p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="flex items-center gap-2 px-4 py-2 bg-brand-yellow text-brand-black text-sm font-semibold rounded-lg hover:bg-brand-yellow-light transition-colors cursor-pointer"
        >
          <Plus size={16} /> Add User
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{userList.length}</div>
          <div className="text-xs text-brand-muted">Total Users</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-status-online">{userList.filter(u => u.status === 'active').length}</div>
          <div className="text-xs text-brand-muted">Active Now</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-brand-yellow">{userList.filter(u => u.network === 'Jonathan Prime').length}</div>
          <div className="text-xs text-brand-muted">Jonathan Prime</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-orange-400">{userList.filter(u => u.network === 'Guest Network').length}</div>
          <div className="text-xs text-brand-muted">Guest Network</div>
        </div>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="bg-brand-card border border-brand-yellow/30 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-brand-yellow mb-4">Add User to Network</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <input value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} placeholder="Full Name" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
            <input value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} placeholder="Email" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
            <select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })} className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white focus:border-brand-yellow outline-none">
              <option value="User">User</option>
              <option value="Network Admin">Network Admin</option>
              <option value="IT Support">IT Support</option>
              <option value="Guest">Guest</option>
            </select>
            <input value={newUser.department} onChange={e => setNewUser({ ...newUser, department: e.target.value })} placeholder="Department" className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none" />
            <select value={newUser.network} onChange={e => setNewUser({ ...newUser, network: e.target.value })} className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white focus:border-brand-yellow outline-none">
              <option value="Jonathan Prime">Jonathan Prime</option>
              <option value="Guest Network">Guest Network</option>
            </select>
          </div>
          <div className="flex gap-2 mt-3">
            <button type="submit" className="px-4 py-2 bg-brand-yellow text-brand-black text-sm font-semibold rounded-lg hover:bg-brand-yellow-light cursor-pointer">Add User</button>
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 bg-brand-border text-white text-sm rounded-lg hover:bg-white/10 cursor-pointer">Cancel</button>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search users..."
            className="w-full bg-brand-dark border border-brand-border rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-brand-muted focus:border-brand-yellow outline-none"
          />
        </div>
        <div className="flex bg-brand-dark border border-brand-border rounded-lg overflow-hidden">
          {roles.map(r => (
            <button key={r} onClick={() => setRoleFilter(r)} className={`px-3 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${roleFilter === r ? 'bg-brand-yellow text-brand-black' : 'text-brand-muted hover:text-white'}`}>
              {r === 'all' ? 'All' : r}
            </button>
          ))}
        </div>
      </div>

      {/* User cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map(user => (
          <div key={user.id} className="bg-brand-card border border-brand-border rounded-xl p-4 hover:border-brand-yellow/30 transition-colors">
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="w-11 h-11 rounded-full bg-brand-yellow/15 flex items-center justify-center shrink-0">
                <span className="text-brand-yellow font-bold text-sm">
                  {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold text-white truncate">{user.name}</h4>
                  <StatusBadge status={user.status} />
                </div>
                <div className="text-xs text-brand-muted truncate">{user.email}</div>
                <div className="flex items-center gap-3 mt-1.5 text-[10px] text-brand-muted">
                  <span className="flex items-center gap-1"><Shield size={10} /> {user.role}</span>
                  <span>{user.department}</span>
                  <span className="flex items-center gap-1"><Laptop size={10} /> {user.devices} devices</span>
                </div>
              </div>

              {/* Network badge & actions */}
              <div className="text-right shrink-0">
                <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${user.network === 'Jonathan Prime' ? 'bg-brand-yellow/15 text-brand-yellow border border-brand-yellow/30' : 'bg-orange-500/15 text-orange-400 border border-orange-500/30'}`}>
                  {user.network}
                </span>
                <div className="flex items-center gap-1 mt-2 justify-end">
                  <button className="p-1 rounded hover:bg-white/10 text-brand-muted hover:text-brand-yellow cursor-pointer"><Edit3 size={12} /></button>
                  <button onClick={() => removeUser(user.id)} className="p-1 rounded hover:bg-white/10 text-brand-muted hover:text-status-offline cursor-pointer"><Trash2 size={12} /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
