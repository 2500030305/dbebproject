import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Bell, Shield, Database, Globe, Palette, Save, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const sections = [
  {
    id: 'general', label: 'General', icon: Settings,
    fields: [
      { id: 'company', label: 'Company Name', type: 'text', value: 'NEXUS Corp' },
      { id: 'timezone', label: 'Timezone', type: 'select', value: 'UTC-5', options: ['UTC-8', 'UTC-5', 'UTC+0', 'UTC+5', 'UTC+8'] },
      { id: 'currency', label: 'Currency', type: 'select', value: 'USD', options: ['USD', 'EUR', 'GBP', 'JPY', 'INR'] },
      { id: 'language', label: 'Language', type: 'select', value: 'English', options: ['English', 'Spanish', 'French', 'German', 'Japanese'] },
    ]
  },
  {
    id: 'notifications', label: 'Notifications', icon: Bell,
    toggles: [
      { id: 'low_stock', label: 'Low Stock Alerts', desc: 'Notify when items fall below minimum threshold', value: true },
      { id: 'orders', label: 'New Order Alerts', desc: 'Receive notifications for incoming orders', value: true },
      { id: 'delivery', label: 'Delivery Updates', desc: 'Track shipment and delivery status changes', value: false },
      { id: 'reports', label: 'Automated Reports', desc: 'Weekly performance summary via email', value: true },
    ]
  },
  {
    id: 'security', label: 'Security', icon: Shield,
    fields: [
      { id: 'session', label: 'Session Timeout (minutes)', type: 'number', value: '30' },
      { id: 'attempts', label: 'Max Login Attempts', type: 'number', value: '5' },
    ],
    toggles: [
      { id: '2fa', label: 'Two-Factor Authentication', desc: 'Require 2FA for all admin accounts', value: false },
      { id: 'audit', label: 'Audit Logging', desc: 'Log all user actions for compliance', value: true },
    ]
  },
];

function Toggle({ value, onChange }) {
  return (
    <button onClick={() => onChange(!value)}
      className={`w-11 h-6 rounded-full transition-all duration-200 relative flex-shrink-0 ${value ? 'bg-neon-cyan/20 border border-neon-cyan/40' : 'bg-white/10 border border-white/10'}`}>
      <div className={`w-4 h-4 rounded-full transition-all duration-200 absolute top-0.5 ${value ? 'left-6 bg-neon-cyan' : 'left-0.5 bg-white/30'}`}
        style={value ? { boxShadow: '0 0 8px rgba(0,245,255,0.6)' } : {}} />
    </button>
  );
}

export default function AdminSettings() {
  const [activeSection, setActiveSection] = useState('general');
  const [settings, setSettings] = useState(() => {
    const s = {};
    sections.forEach(sec => {
      sec.fields?.forEach(f => { s[f.id] = f.value; });
      sec.toggles?.forEach(t => { s[t.id] = t.value; });
    });
    return s;
  });

  const current = sections.find(s => s.id === activeSection);

  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <div className="w-1 h-6 rounded-full bg-neon-cyan" style={{ boxShadow: '0 0 8px rgba(0,245,255,0.8)' }} />
              <h1 className="page-title">Settings</h1>
            </div>
            <p className="text-white/40 text-sm ml-3">System configuration and preferences</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => toast.success('Settings reset to defaults')}
              className="flex items-center gap-2 btn-primary text-sm">
              <RefreshCw className="w-4 h-4" /> Reset
            </button>
            <button onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-dark-900 font-semibold text-sm"
              style={{ background: 'linear-gradient(135deg, #00f5ff, #0080ff)', boxShadow: '0 0 20px rgba(0,245,255,0.3)' }}>
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Sidebar */}
        <motion.div className="glass-card p-3 h-fit"
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          {sections.map((s) => (
            <button key={s.id} onClick={() => setActiveSection(s.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 mb-1 ${activeSection === s.id ? 'text-neon-cyan bg-neon-cyan/10 border border-neon-cyan/20' : 'text-white/50 hover:text-white hover:bg-white/5'}`}>
              <s.icon className="w-4 h-4" />
              {s.label}
            </button>
          ))}
        </motion.div>

        {/* Content */}
        <motion.div className="lg:col-span-3 glass-card p-6"
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-neon-cyan/10 flex items-center justify-center border border-neon-cyan/20">
              <current.icon className="w-4 h-4 text-neon-cyan" />
            </div>
            <div>
              <h3 className="font-semibold text-white">{current.label} Settings</h3>
              <p className="text-xs text-white/30 font-mono">Configure {current.label.toLowerCase()} preferences</p>
            </div>
          </div>

          <div className="space-y-5">
            {current.fields?.map((field, i) => (
              <motion.div key={field.id}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <label className="text-xs text-white/40 uppercase tracking-widest mb-2 block">{field.label}</label>
                {field.type === 'select' ? (
                  <select
                    value={settings[field.id]}
                    onChange={e => setSettings(s => ({ ...s, [field.id]: e.target.value }))}
                    className="input-cyber max-w-sm appearance-none">
                    {field.options.map(o => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input
                    type={field.type}
                    value={settings[field.id]}
                    onChange={e => setSettings(s => ({ ...s, [field.id]: e.target.value }))}
                    className="input-cyber max-w-sm" />
                )}
              </motion.div>
            ))}

            {current.toggles && (
              <div className="space-y-3">
                {current.fields && <div className="border-t border-white/5 pt-5" />}
                {current.toggles.map((toggle, i) => (
                  <motion.div key={toggle.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 transition-all"
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: (current.fields?.length || 0) * 0.06 + i * 0.06 }}>
                    <div className="flex-1 mr-4">
                      <p className="text-sm font-medium text-white">{toggle.label}</p>
                      <p className="text-xs text-white/40 mt-0.5">{toggle.desc}</p>
                    </div>
                    <Toggle
                      value={settings[toggle.id]}
                      onChange={v => setSettings(s => ({ ...s, [toggle.id]: v }))}
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
