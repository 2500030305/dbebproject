import { motion } from 'framer-motion';
import { Package, ClipboardList, CheckCircle, Clock, TrendingUp, Activity, Bell } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '../../hooks/useAuth';
import { userRequests, products } from '../../data/mockData';
import StatCard from '../../components/shared/StatCard';

const usageData = [
  { week: 'W1', used: 12 }, { week: 'W2', used: 18 }, { week: 'W3', used: 9 },
  { week: 'W4', used: 25 }, { week: 'W5', used: 21 }, { week: 'W6', used: 30 },
];

const myProducts = products.slice(0, 5);

const notifications = [
  { id: 1, msg: 'REQ-004 approved — Quantum Memory Chip 1TB', time: '2 hrs ago', type: 'success' },
  { id: 2, msg: 'REQ-003 rejected — item currently out of stock', time: '1 day ago', type: 'error' },
  { id: 3, msg: 'New stock available: Neural Interface Module', time: '2 days ago', type: 'info' },
];

const timeline = [
  { action: 'Request Submitted', detail: 'REQ-005 — Smart Grid Controller x3', time: 'Today, 09:14', color: '#00f5ff' },
  { action: 'Request Approved', detail: 'REQ-004 — Quantum Memory Chip x10', time: 'Yesterday, 14:30', color: '#00ff88' },
  { action: 'Request Rejected', detail: 'REQ-003 — Holographic Display x1', time: '2 days ago', color: '#ff4444' },
  { action: 'Request Submitted', detail: 'REQ-002 — Neural Interface Module x2', time: '3 days ago', color: '#00f5ff' },
];

export default function UserDashboard() {
  const { user } = useAuth();
  const pending = userRequests.filter(r => r.status === 'Pending').length;
  const approved = userRequests.filter(r => r.status === 'Approved').length;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-0.5">
          <div className="w-1 h-6 rounded-full bg-neon-green" style={{ boxShadow: '0 0 8px rgba(0,255,136,0.8)' }} />
          <h1 className="page-title">Welcome back, {user?.name?.split(' ')[0]}</h1>
        </div>
        <p className="text-white/40 text-sm ml-3">Your inventory portal · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Assigned Items" value={myProducts.length} icon={Package} color="#00ff88" delay={0} />
        <StatCard title="Pending Requests" value={pending} icon={Clock} trend={-10} color="#ffee00" delay={0.1} />
        <StatCard title="Approved Requests" value={approved} icon={CheckCircle} trend={15} color="#00f5ff" delay={0.2} />
        <StatCard title="Total Requests" value={userRequests.length} icon={ClipboardList} color="#8b00ff" delay={0.3} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3 className="font-semibold text-white mb-1">My Usage This Month</h3>
          <p className="text-xs text-white/30 font-mono mb-4">Items requested per week</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={usageData}>
              <defs>
                <linearGradient id="useGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00ff88" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="week" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'rgba(8,15,24,0.95)', border: '1px solid rgba(0,255,136,0.2)', borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="used" name="Items Used" stroke="#00ff88" strokeWidth={2} fill="url(#useGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Recent requests */}
        <motion.div className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <h3 className="font-semibold text-white mb-1">Recent Requests</h3>
          <p className="text-xs text-white/30 font-mono mb-4">Latest stock requests status</p>
          <div className="space-y-2">
            {userRequests.map((r, i) => {
              const sc = {
                'Approved': { color: '#00ff88', bg: 'rgba(0,255,136,0.1)', border: 'rgba(0,255,136,0.2)' },
                'Pending': { color: '#ffee00', bg: 'rgba(255,238,0,0.1)', border: 'rgba(255,238,0,0.2)' },
                'Rejected': { color: '#ff4444', bg: 'rgba(255,68,68,0.1)', border: 'rgba(255,68,68,0.2)' },
              }[r.status];
              return (
                <motion.div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/3 border border-white/5"
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.05 }}>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white/80 truncate">{r.product}</p>
                    <p className="text-xs text-white/30 font-mono">{r.id} · {r.quantity} units</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0"
                    style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>
                    {r.status}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Activity timeline + Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-4 h-4 text-neon-green" />
            <h3 className="font-semibold text-white text-sm">Activity Timeline</h3>
          </div>
          <div className="space-y-3 relative">
            <div className="absolute left-2 top-0 bottom-0 w-px bg-white/5" />
            {timeline.map((t, i) => (
              <motion.div key={i} className="flex gap-3 pl-6 relative"
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.07 }}>
                <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full flex items-center justify-center"
                  style={{ background: `${t.color}20`, border: `1px solid ${t.color}40` }}>
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: t.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold" style={{ color: t.color }}>{t.action}</p>
                  <p className="text-xs text-white/50 mt-0.5">{t.detail}</p>
                  <p className="text-xs text-white/25 mt-0.5 font-mono">{t.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-4 h-4 text-neon-green" />
            <h3 className="font-semibold text-white text-sm">Notifications</h3>
            <span className="ml-auto badge-success text-xs">{notifications.length} new</span>
          </div>
          <div className="space-y-3">
            {notifications.map((n, i) => {
              const c = { success: '#00ff88', error: '#ff4444', info: '#00f5ff' }[n.type];
              return (
                <motion.div key={i} className="p-3 rounded-xl border border-white/5 bg-white/3 hover:border-white/10 transition-all"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.07 }}>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: c, boxShadow: `0 0 6px ${c}` }} />
                    <div>
                      <p className="text-xs text-white/70 leading-relaxed">{n.msg}</p>
                      <p className="text-xs text-white/25 font-mono mt-1">{n.time}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
