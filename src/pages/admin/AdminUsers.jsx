import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Shield, User, Mail, Clock, Plus, Edit2, Trash2, Search } from 'lucide-react';
import toast from 'react-hot-toast';

const initialUsers = [
  { id: 1, name: 'Alex Mercer', email: 'admin@inventory.com', role: 'admin', department: 'Operations', status: 'Active', lastLogin: '2 min ago', avatar: 'AM' },
  { id: 2, name: 'Jordan Lee', email: 'user@inventory.com', role: 'user', department: 'Warehouse', status: 'Active', lastLogin: '1 hr ago', avatar: 'JL' },
  { id: 3, name: 'Sam Rivera', email: 'sam@inventory.com', role: 'user', department: 'Logistics', status: 'Active', lastLogin: '3 hrs ago', avatar: 'SR' },
  { id: 4, name: 'Dana Kim', email: 'dana@inventory.com', role: 'user', department: 'Procurement', status: 'Inactive', lastLogin: '2 days ago', avatar: 'DK' },
  { id: 5, name: 'Chris Wang', email: 'chris@inventory.com', role: 'admin', department: 'IT', status: 'Active', lastLogin: '30 min ago', avatar: 'CW' },
  { id: 6, name: 'Taylor Brooks', email: 'taylor@inventory.com', role: 'user', department: 'Finance', status: 'Active', lastLogin: '5 hrs ago', avatar: 'TB' },
];

export default function AdminUsers() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState('');

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.department.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u));
    toast.success('User status updated');
  };

  const deleteUser = (id) => {
    const u = users.find(u => u.id === id);
    setUsers(prev => prev.filter(u => u.id !== id));
    toast.success(`${u.name} removed`);
  };

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="w-1 h-6 rounded-full bg-neon-cyan" style={{ boxShadow: '0 0 8px rgba(0,245,255,0.8)' }} />
            <h1 className="page-title">Users</h1>
          </div>
          <p className="text-white/40 text-sm ml-3">{users.length} total · {users.filter(u => u.status === 'Active').length} active</p>
        </div>
        <button onClick={() => toast.success('Add user modal — integrate with your auth system')}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-dark-900 font-semibold text-sm transition-all duration-200"
          style={{ background: 'linear-gradient(135deg, #00f5ff, #0080ff)', boxShadow: '0 0 20px rgba(0,245,255,0.3)' }}>
          <Plus className="w-4 h-4" /> Add User
        </button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: users.length, color: '#00f5ff', icon: Users },
          { label: 'Admins', value: users.filter(u => u.role === 'admin').length, color: '#8b00ff', icon: Shield },
          { label: 'Active', value: users.filter(u => u.status === 'Active').length, color: '#00ff88', icon: User },
          { label: 'Inactive', value: users.filter(u => u.status === 'Inactive').length, color: '#ff4444', icon: Clock },
        ].map((s, i) => (
          <motion.div key={i} className="glass-card p-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            style={{ borderColor: `${s.color}15` }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider">{s.label}</p>
                <p className="font-display text-2xl font-bold mt-0.5" style={{ color: s.color }}>{s.value}</p>
              </div>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${s.color}15`, border: `1px solid ${s.color}25` }}>
                <s.icon className="w-5 h-5" style={{ color: s.color }} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Search */}
      <motion.div className="glass-card p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search users..." className="input-cyber pl-9 text-sm" />
        </div>
      </motion.div>

      {/* Users grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnimatePresence>
          {filtered.map((u, i) => (
            <motion.div key={u.id} className="glass-card p-5 hover:border-white/10 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.06 }} whileHover={{ y: -2 }}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm"
                    style={{
                      background: u.role === 'admin' ? 'rgba(139,0,255,0.2)' : 'rgba(0,245,255,0.1)',
                      color: u.role === 'admin' ? '#a855f7' : '#00f5ff',
                      border: `1px solid ${u.role === 'admin' ? 'rgba(139,0,255,0.3)' : 'rgba(0,245,255,0.2)'}`,
                    }}>
                    {u.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{u.name}</p>
                    <p className="text-xs text-white/40 font-mono">{u.email}</p>
                  </div>
                </div>
                <span className={u.status === 'Active' ? 'badge-success' : 'badge-danger'}>{u.status}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <p className="text-xs text-white/30">Role</p>
                  <span className={`text-xs font-medium mt-0.5 block ${u.role === 'admin' ? 'text-purple-400' : 'text-neon-cyan'}`}>
                    {u.role === 'admin' ? '⬡ Administrator' : '◯ User'}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-white/30">Department</p>
                  <p className="text-xs text-white/70 mt-0.5">{u.department}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-white/30">Last Login</p>
                  <p className="text-xs text-white/50 font-mono mt-0.5">{u.lastLogin}</p>
                </div>
              </div>

              <div className="flex gap-2 pt-3 border-t border-white/5">
                <button onClick={() => toggleStatus(u.id)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all border ${u.status === 'Active' ? 'text-red-400 bg-red-400/5 hover:bg-red-400/15 border-red-400/20' : 'text-neon-green bg-neon-green/5 hover:bg-neon-green/15 border-neon-green/20'}`}>
                  {u.status === 'Active' ? 'Deactivate' : 'Activate'}
                </button>
                <button onClick={() => toast.success('Edit user — integrate with your auth system')}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-neon-cyan hover:bg-neon-cyan/10 border border-white/5 transition-all">
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => deleteUser(u.id)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-red-400 hover:bg-red-400/10 border border-white/5 transition-all">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
