import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Building, Shield, Save, Camera, Key } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

function Toggle({ value, onChange }) {
  return (
    <button onClick={() => onChange(!value)}
      className={`w-11 h-6 rounded-full transition-all duration-200 relative flex-shrink-0 ${value ? 'bg-neon-green/20 border border-neon-green/40' : 'bg-white/10 border border-white/10'}`}>
      <div className={`w-4 h-4 rounded-full transition-all duration-200 absolute top-0.5 ${value ? 'left-6 bg-neon-green' : 'left-0.5 bg-white/30'}`}
        style={value ? { boxShadow: '0 0 8px rgba(0,255,136,0.6)' } : {}} />
    </button>
  );
}

export default function UserProfile() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+1 (555) 234-5678',
    department: 'Warehouse Operations',
    location: 'New York, USA',
  });
  const [prefs, setPrefs] = useState({
    emailNotifs: true,
    lowStockAlerts: true,
    weeklyReport: false,
    darkMode: true,
  });

  const handleSave = () => toast.success('Profile updated successfully');

  const stats = [
    { label: 'Total Requests', value: '5', color: '#00f5ff' },
    { label: 'Approved', value: '2', color: '#00ff88' },
    { label: 'Pending', value: '2', color: '#ffee00' },
    { label: 'This Month', value: '3', color: '#8b00ff' },
  ];

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-0.5">
          <div className="w-1 h-6 rounded-full bg-neon-green" style={{ boxShadow: '0 0 8px rgba(0,255,136,0.8)' }} />
          <h1 className="page-title">Profile</h1>
        </div>
        <p className="text-white/40 text-sm ml-3">Manage your account information</p>
      </motion.div>

      {/* Profile hero */}
      <motion.div className="glass-card p-6"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold"
              style={{ background: 'rgba(0,255,136,0.15)', border: '2px solid rgba(0,255,136,0.3)', color: '#00ff88', boxShadow: '0 0 30px rgba(0,255,136,0.2)' }}>
              {user?.avatar}
            </div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg bg-dark-600 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors">
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="text-center sm:text-left flex-1">
            <h2 className="font-display text-xl font-bold text-white">{user?.name}</h2>
            <p className="text-white/50 text-sm mt-0.5">{user?.email}</p>
            <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
              <span className="badge-success text-xs">◯ Active User</span>
              <span className="badge-info text-xs">Warehouse Ops</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 text-white/40 border border-white/10">Member since 2023</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {stats.map((s, i) => (
              <div key={i} className="text-center p-3 rounded-xl bg-white/3 border border-white/5">
                <p className="font-display text-xl font-bold" style={{ color: s.color }}>{s.value}</p>
                <p className="text-xs text-white/30 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Edit profile */}
        <motion.div className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <div className="flex items-center gap-2 mb-5">
            <User className="w-4 h-4 text-neon-green" />
            <h3 className="font-semibold text-white">Personal Information</h3>
          </div>
          <div className="space-y-4">
            {[
              { id: 'name', label: 'Full Name', icon: User },
              { id: 'email', label: 'Email Address', icon: Mail },
              { id: 'phone', label: 'Phone Number', icon: Phone },
              { id: 'department', label: 'Department', icon: Building },
              { id: 'location', label: 'Location', icon: Shield },
            ].map((field, i) => (
              <motion.div key={field.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.05 }}>
                <label className="text-xs text-white/40 uppercase tracking-widest mb-1.5 block">{field.label}</label>
                <div className="relative">
                  <field.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                  <input value={form[field.id]} onChange={e => setForm(f => ({ ...f, [field.id]: e.target.value }))}
                    className="input-cyber pl-10" />
                </div>
              </motion.div>
            ))}
            <button onClick={handleSave}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-sm text-dark-900 mt-2"
              style={{ background: 'linear-gradient(135deg, #00ff88, #00c864)', boxShadow: '0 0 20px rgba(0,255,136,0.3)' }}>
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>
        </motion.div>

        <div className="space-y-4">
          {/* Preferences */}
          <motion.div className="glass-card p-5"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h3 className="font-semibold text-white mb-4">Preferences</h3>
            <div className="space-y-3">
              {[
                { id: 'emailNotifs', label: 'Email Notifications', desc: 'Receive updates via email' },
                { id: 'lowStockAlerts', label: 'Low Stock Alerts', desc: 'Alerts when items run low' },
                { id: 'weeklyReport', label: 'Weekly Report', desc: 'Summary every Monday' },
                { id: 'darkMode', label: 'Dark Mode', desc: 'Use dark theme (recommended)' },
              ].map((pref, i) => (
                <div key={pref.id} className="flex items-center justify-between p-3 rounded-lg bg-white/3 border border-white/5">
                  <div>
                    <p className="text-sm font-medium text-white">{pref.label}</p>
                    <p className="text-xs text-white/30 mt-0.5">{pref.desc}</p>
                  </div>
                  <Toggle value={prefs[pref.id]} onChange={v => setPrefs(p => ({ ...p, [pref.id]: v }))} />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Security */}
          <motion.div className="glass-card p-5"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <h3 className="font-semibold text-white mb-4">Security</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-white/40 uppercase tracking-widest mb-1.5 block">Current Password</label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                  <input type="password" placeholder="••••••••" className="input-cyber pl-10" />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/40 uppercase tracking-widest mb-1.5 block">New Password</label>
                <input type="password" placeholder="••••••••" className="input-cyber" />
              </div>
              <button onClick={() => toast.success('Password updated')}
                className="w-full py-2 rounded-lg text-sm font-medium btn-primary">
                Update Password
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
