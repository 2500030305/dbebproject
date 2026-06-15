import { motion } from 'framer-motion';
import {
  Package, TrendingDown, DollarSign, ShoppingCart, AlertTriangle, Brain, Activity
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import StatCard from '../../components/shared/StatCard';
import {
  monthlyRevenue, stockMovement, categoryData, recentActivity,
  warehouseData, aiInsights, topProducts
} from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3 border border-neon-cyan/20 text-xs">
      <p className="text-white/50 mb-1 font-mono">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="font-medium">
          {p.name}: {typeof p.value === 'number' && p.value > 1000 ? `$${(p.value/1000).toFixed(1)}k` : p.value}
        </p>
      ))}
    </div>
  );
};

const activityColors = { update: '#00f5ff', order: '#00ff88', alert: '#ff4444', add: '#8b00ff' };

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-1 h-6 rounded-full bg-neon-cyan" style={{ boxShadow: '0 0 8px rgba(0,245,255,0.8)' }} />
          <h1 className="page-title">Command Center</h1>
        </div>
        <p className="text-white/40 text-sm ml-3">Real-time inventory intelligence · Last sync 2 min ago</p>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Products" value={1247} icon={Package} trend={8.2} color="#00f5ff" delay={0} />
        <StatCard title="Low Stock" value={23} icon={TrendingDown} trend={-12.5} color="#ff4444" delay={0.1} />
        <StatCard title="Monthly Revenue" value={731000} icon={DollarSign} trend={19.2} prefix="$" color="#00ff88" delay={0.2} />
        <StatCard title="Pending Orders" value={18} icon={ShoppingCart} trend={5.8} color="#8b00ff" delay={0.3} />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue chart */}
        <motion.div
          className="glass-card p-5 lg:col-span-2"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-white">Revenue vs Target</h3>
              <p className="text-xs text-white/30 font-mono mt-0.5">Monthly performance overview</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-neon-cyan" />Revenue</span>
              <span className="flex items-center gap-1.5 text-white/50"><span className="w-2 h-2 rounded-full bg-white/20" />Target</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f5ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00f5ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="targetGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="rgba(255,255,255,0.2)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="rgba(255,255,255,0.2)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#00f5ff" strokeWidth={2} fill="url(#revGrad)" />
              <Area type="monotone" dataKey="target" name="Target" stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} strokeDasharray="5 5" fill="url(#targetGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category pie */}
        <motion.div
          className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        >
          <h3 className="font-semibold text-white mb-1">Category Split</h3>
          <p className="text-xs text-white/30 font-mono mb-3">Inventory by category</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {categoryData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="rgba(0,0,0,0.5)" strokeWidth={1} />
                ))}
              </Pie>
              <Tooltip formatter={(v, n) => [`${v}%`, n]} contentStyle={{ background: 'rgba(8,15,24,0.95)', border: '1px solid rgba(0,245,255,0.2)', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {categoryData.map((c, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="text-white/60">{c.name}</span>
                </div>
                <span className="font-mono font-semibold" style={{ color: c.color }}>{c.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Stock movement & warehouse */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Stock movement */}
        <motion.div
          className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        >
          <h3 className="font-semibold text-white mb-1">Stock Movement</h3>
          <p className="text-xs text-white/30 font-mono mb-4">Weekly inbound / outbound</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={stockMovement} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="inbound" name="Inbound" fill="#00f5ff" opacity={0.7} radius={[2, 2, 0, 0]} />
              <Bar dataKey="outbound" name="Outbound" fill="#00ff88" opacity={0.7} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Warehouse utilization */}
        <motion.div
          className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
        >
          <h3 className="font-semibold text-white mb-1">Warehouse Utilization</h3>
          <p className="text-xs text-white/30 font-mono mb-4">Storage capacity by zone</p>
          <div className="space-y-3">
            {warehouseData.map((w, i) => {
              const pct = w.used;
              const color = pct > 85 ? '#ff4444' : pct > 60 ? '#ffee00' : '#00ff88';
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.05 }}>
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold" style={{ color }}>{w.id}</span>
                      <span className="text-xs text-white/60">{w.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-white/30 font-mono">{w.items} items</span>
                      <span className="text-xs font-bold font-mono" style={{ color }}>{pct}%</span>
                    </div>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}60` }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.6 + i * 0.05, duration: 0.8 }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* AI insights + Top products + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* AI Insights */}
        <motion.div
          className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Brain className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-sm">AI Insights</h3>
              <p className="text-xs text-white/30 font-mono">Nexus Intelligence</p>
            </div>
          </div>
          <div className="space-y-3">
            {aiInsights.map((insight, i) => {
              const colors = { critical: '#ff4444', warning: '#ffee00', high: '#ff8800', info: '#00f5ff' };
              const c = colors[insight.severity];
              return (
                <motion.div key={i}
                  className="p-3 rounded-lg border transition-all duration-200 hover:border-opacity-40 cursor-pointer"
                  style={{ background: `${c}08`, borderColor: `${c}20` }}
                  whileHover={{ scale: 1.01 }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55 + i * 0.1 }}
                >
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: c, boxShadow: `0 0 6px ${c}` }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold" style={{ color: c }}>{insight.title}</p>
                      <p className="text-xs text-white/50 mt-0.5 leading-relaxed">{insight.detail}</p>
                      <button className="text-xs mt-1.5 font-medium" style={{ color: c }}>{insight.action} →</button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Top products */}
        <motion.div
          className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
        >
          <h3 className="font-semibold text-white mb-1">Top Products</h3>
          <p className="text-xs text-white/30 font-mono mb-4">By revenue this month</p>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <motion.div key={i} className="flex items-center gap-3"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.05 }}>
                <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 font-display text-xs font-bold"
                  style={{
                    background: i === 0 ? 'rgba(0,245,255,0.2)' : i === 1 ? 'rgba(0,255,136,0.15)' : 'rgba(255,255,255,0.05)',
                    color: i === 0 ? '#00f5ff' : i === 1 ? '#00ff88' : 'rgba(255,255,255,0.3)',
                    border: `1px solid ${i === 0 ? 'rgba(0,245,255,0.3)' : 'rgba(255,255,255,0.05)'}`,
                  }}>
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-white/80 truncate">{p.name}</p>
                  <p className="text-xs text-white/30 font-mono">${(p.revenue / 1000).toFixed(0)}k • {p.sales} units</p>
                </div>
                <div className={`text-xs font-semibold font-mono ${p.growth >= 0 ? 'text-neon-green' : 'text-red-400'}`}>
                  {p.growth >= 0 ? '+' : ''}{p.growth}%
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent activity */}
        <motion.div
          className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-4 h-4 text-neon-cyan" />
            <h3 className="font-semibold text-white text-sm">Recent Activity</h3>
            <div className="ml-auto w-2 h-2 bg-neon-green rounded-full" style={{ boxShadow: '0 0 6px #00ff88' }} />
          </div>
          <div className="space-y-3 relative">
            <div className="absolute left-2 top-0 bottom-0 w-px bg-white/5" />
            {recentActivity.map((a, i) => {
              const c = activityColors[a.type];
              return (
                <motion.div key={i} className="flex gap-3 pl-6 relative"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.65 + i * 0.05 }}>
                  <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full flex items-center justify-center"
                    style={{ background: `${c}20`, border: `1px solid ${c}40` }}>
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: c }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white/80">{a.action}</p>
                    <p className="text-xs text-white/40 truncate mt-0.5">{a.detail}</p>
                    <p className="text-xs text-white/25 mt-0.5 font-mono">{a.time}</p>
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
