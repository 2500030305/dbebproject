import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCheck, X, Package, ClipboardList, AlertTriangle, Info } from 'lucide-react';
import toast from 'react-hot-toast';

const initialNotifications = [
  { id: 1, type: 'success', title: 'Request Approved', message: 'Your request REQ-004 for Quantum Memory Chip 1TB (10 units) has been approved.', time: '2 hours ago', read: false },
  { id: 2, type: 'error', title: 'Request Rejected', message: 'REQ-003 for Holographic Display 8K was rejected. Item is currently out of stock.', time: '1 day ago', read: false },
  { id: 3, type: 'info', title: 'Stock Available', message: 'Neural Interface Module is back in stock with 45 units available. You can now submit a request.', time: '2 days ago', read: false },
  { id: 4, type: 'warning', title: 'Low Stock Warning', message: 'Quantum Memory Chip 1TB is running low (8 units). Consider submitting your request soon.', time: '3 days ago', read: true },
  { id: 5, type: 'success', title: 'Request Approved', message: 'REQ-001 for Quantum Processor X9 (5 units) has been approved and is ready for pickup.', time: '5 days ago', read: true },
  { id: 6, type: 'info', title: 'New Inventory Update', message: 'Monthly inventory sync completed. 12 new products have been added to the catalog.', time: '1 week ago', read: true },
];

const TYPE_CONFIG = {
  success: { color: '#00ff88', bg: 'rgba(0,255,136,0.1)', border: 'rgba(0,255,136,0.2)', icon: CheckCheck },
  error: { color: '#ff4444', bg: 'rgba(255,68,68,0.1)', border: 'rgba(255,68,68,0.2)', icon: X },
  info: { color: '#00f5ff', bg: 'rgba(0,245,255,0.1)', border: 'rgba(0,245,255,0.2)', icon: Info },
  warning: { color: '#ffee00', bg: 'rgba(255,238,0,0.1)', border: 'rgba(255,238,0,0.2)', icon: AlertTriangle },
};

export default function UserNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState('All');

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const dismiss = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const markRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const filtered = filter === 'All' ? notifications : filter === 'Unread' ? notifications.filter(n => !n.read) : notifications.filter(n => n.type === filter.toLowerCase());

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="w-1 h-6 rounded-full bg-neon-green" style={{ boxShadow: '0 0 8px rgba(0,255,136,0.8)' }} />
            <h1 className="page-title">Notifications</h1>
            {unreadCount > 0 && (
              <span className="bg-neon-green/20 text-neon-green border border-neon-green/30 px-2 py-0.5 rounded-full text-xs font-mono font-bold">
                {unreadCount}
              </span>
            )}
          </div>
          <p className="text-white/40 text-sm ml-3">{notifications.length} total · {unreadCount} unread</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="flex items-center gap-2 text-sm"
            style={{ color: '#00ff88' }}>
            <CheckCheck className="w-4 h-4" /> Mark all read
          </button>
        )}
      </motion.div>

      {/* Filter tabs */}
      <motion.div className="flex gap-2 flex-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        {['All', 'Unread', 'Success', 'Error', 'Info', 'Warning'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === f ? 'bg-neon-green/20 text-neon-green border border-neon-green/30' : 'text-white/40 hover:text-white bg-white/5 border border-white/5'}`}>
            {f}
          </button>
        ))}
      </motion.div>

      {/* Notifications */}
      <div className="space-y-3">
        <AnimatePresence>
          {filtered.map((n, i) => {
            const tc = TYPE_CONFIG[n.type];
            const Icon = tc.icon;
            return (
              <motion.div key={n.id}
                className={`glass-card p-4 flex gap-4 cursor-pointer transition-all duration-200 ${!n.read ? 'border-l-2' : ''}`}
                style={{ borderLeftColor: !n.read ? tc.color : undefined, borderColor: !n.read ? `${tc.color}15` : undefined }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => markRead(n.id)}
                whileHover={{ scale: 1.005 }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: tc.bg, border: `1px solid ${tc.border}` }}>
                  <Icon className="w-5 h-5" style={{ color: tc.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm text-white">{n.title}</p>
                      {!n.read && <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: tc.color, boxShadow: `0 0 6px ${tc.color}` }} />}
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); dismiss(n.id); }}
                      className="text-white/20 hover:text-white/60 transition-colors flex-shrink-0">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-white/50 mt-1 leading-relaxed">{n.message}</p>
                  <p className="text-xs text-white/25 font-mono mt-2">{n.time}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {filtered.length === 0 && (
          <motion.div className="glass-card py-16 text-center"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Bell className="w-10 h-10 text-white/10 mx-auto mb-3" />
            <p className="text-white/30 text-sm">No notifications here</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
