import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, TrendingDown, Package, Clock, X, Bell, CheckCheck } from 'lucide-react';
import { alerts as initialAlerts } from '../../data/mockData';
import toast from 'react-hot-toast';

const SEVERITY_MAP = {
  critical: { color: '#ff4444', bg: 'rgba(255,68,68,0.1)', border: 'rgba(255,68,68,0.2)', label: 'CRITICAL' },
  high: { color: '#ff8800', bg: 'rgba(255,136,0,0.1)', border: 'rgba(255,136,0,0.2)', label: 'HIGH' },
  warning: { color: '#ffee00', bg: 'rgba(255,238,0,0.1)', border: 'rgba(255,238,0,0.2)', label: 'WARNING' },
  medium: { color: '#00f5ff', bg: 'rgba(0,245,255,0.1)', border: 'rgba(0,245,255,0.2)', label: 'MEDIUM' },
};

const TYPE_ICONS = {
  low_stock: TrendingDown,
  out_of_stock: Package,
  overstock: Package,
  expiry: Clock,
  order_delayed: AlertTriangle,
};

export default function AdminAlerts() {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [filter, setFilter] = useState('All');

  const dismiss = (id) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
    toast.success('Alert dismissed');
  };

  const dismissAll = () => {
    setAlerts([]);
    toast.success('All alerts cleared');
  };

  const filtered = filter === 'All' ? alerts : alerts.filter(a => a.severity === filter.toLowerCase());

  const counts = {
    critical: alerts.filter(a => a.severity === 'critical').length,
    high: alerts.filter(a => a.severity === 'high').length,
    warning: alerts.filter(a => a.severity === 'warning').length,
  };

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="w-1 h-6 rounded-full bg-red-400" style={{ boxShadow: '0 0 8px rgba(255,68,68,0.8)' }} />
            <h1 className="page-title">System Alerts</h1>
            {alerts.length > 0 && (
              <span className="bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full text-xs font-mono font-bold">
                {alerts.length}
              </span>
            )}
          </div>
          <p className="text-white/40 text-sm ml-3">Real-time inventory warnings and notifications</p>
        </div>
        {alerts.length > 0 && (
          <button onClick={dismissAll} className="flex items-center gap-2 btn-primary text-sm">
            <CheckCheck className="w-4 h-4" /> Dismiss All
          </button>
        )}
      </motion.div>

      {/* Alert summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {Object.entries(counts).map(([sev, count], i) => {
          const s = SEVERITY_MAP[sev];
          return (
            <motion.div key={sev} className="glass-card p-4"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              style={{ borderColor: s.border }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-mono font-bold" style={{ color: s.color }}>{s.label}</p>
                  <p className="font-display text-3xl font-bold text-white mt-1">{count}</p>
                </div>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: s.bg, border: `1px solid ${s.border}` }}>
                  <Bell className="w-5 h-5" style={{ color: s.color }} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Filters */}
      <motion.div className="flex gap-2 flex-wrap"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        {['All', 'Critical', 'High', 'Warning', 'Medium'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === f ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30' : 'text-white/40 hover:text-white bg-white/5 border border-white/5'}`}>
            {f}
          </button>
        ))}
      </motion.div>

      {/* Alert list */}
      <div className="space-y-3">
        <AnimatePresence>
          {filtered.map((alert, i) => {
            const s = SEVERITY_MAP[alert.severity];
            const Icon = TYPE_ICONS[alert.type] || AlertTriangle;
            return (
              <motion.div key={alert.id}
                className="glass-card p-4 flex items-start gap-4 relative overflow-hidden"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                transition={{ delay: i * 0.05 }}
                style={{ borderColor: s.border }}
                whileHover={{ scale: 1.005 }}
              >
                {/* Left accent */}
                <div className="absolute left-0 top-0 bottom-0 w-0.5" style={{ background: s.color }} />

                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.bg }}>
                  <Icon className="w-5 h-5" style={{ color: s.color }} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded text-xs font-mono font-bold" style={{ background: s.bg, color: s.color }}>
                          {s.label}
                        </span>
                        <span className="text-xs text-white/30 font-mono">{alert.type.replace('_', ' ').toUpperCase()}</span>
                      </div>
                      <p className="font-semibold text-white text-sm">{alert.product}</p>
                      <p className="text-xs text-white/30 font-mono mt-0.5">SKU: {alert.sku || alert.orderId}</p>
                    </div>
                    <button onClick={() => dismiss(alert.id)}
                      className="text-white/20 hover:text-white/60 transition-colors flex-shrink-0 mt-1">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4 mt-2">
                    {alert.current !== undefined && (
                      <>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs text-white/30">Current:</span>
                          <span className="text-xs font-bold font-mono" style={{ color: s.color }}>{alert.current} units</span>
                        </div>
                        {alert.minimum && (
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs text-white/30">Min:</span>
                            <span className="text-xs font-mono text-white/50">{alert.minimum} units</span>
                          </div>
                        )}
                      </>
                    )}
                    <span className="text-xs text-white/20 font-mono ml-auto">{alert.time}</span>
                  </div>

                  <div className="flex gap-2 mt-3">
                    <button className="btn-primary text-xs py-1.5 px-3">Take Action</button>
                    <button className="text-xs py-1.5 px-3 rounded-lg text-white/40 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 transition-all">
                      View Details
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {filtered.length === 0 && (
          <motion.div className="glass-card p-16 text-center"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="w-16 h-16 rounded-full bg-neon-green/10 flex items-center justify-center mx-auto mb-4">
              <CheckCheck className="w-8 h-8 text-neon-green" />
            </div>
            <h3 className="font-semibold text-white mb-1">All Clear</h3>
            <p className="text-white/40 text-sm">No active alerts in this category</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
