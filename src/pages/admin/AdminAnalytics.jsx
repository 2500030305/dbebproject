import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';
import { TrendingUp, Target, Zap, BarChart3, Brain } from 'lucide-react';
import { monthlyRevenue, demandForecast, supplierPerformance, heatmapData, categoryData } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3 border border-neon-cyan/20 text-xs min-w-[140px]">
      <p className="text-white/50 mb-1.5 font-mono">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex justify-between gap-3">
          <span style={{ color: p.color }}>{p.name}</span>
          <span className="font-mono font-semibold text-white">{typeof p.value === 'number' && p.value > 999 ? `$${(p.value / 1000).toFixed(0)}k` : p.value}</span>
        </div>
      ))}
    </div>
  );
};

function HeatCell({ value, max }) {
  const intensity = value / max;
  const alpha = 0.1 + intensity * 0.8;
  return (
    <div
      className="w-full h-8 rounded flex items-center justify-center text-xs font-mono transition-all duration-200 cursor-pointer hover:scale-105"
      style={{
        background: `rgba(0, 245, 255, ${alpha})`,
        color: intensity > 0.5 ? '#020408' : `rgba(0, 245, 255, ${0.3 + intensity * 0.7})`,
        border: `1px solid rgba(0, 245, 255, ${alpha * 0.5})`,
      }}
    >
      {value}
    </div>
  );
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const maxHeat = Math.max(...heatmapData.flatMap(r => DAYS.map(d => r[d])));

const aiRecs = [
  { icon: '📦', title: 'Restock Priority', desc: 'Neural Interface Module should be restocked within 48h to prevent stockout. Current demand suggests 3.4x consumption spike.', color: '#ff4444' },
  { icon: '💰', title: 'Revenue Opportunity', desc: 'Photon Laser Array shows 15.8% MoM growth. Increasing stock allocation by 30% could yield $180k additional revenue.', color: '#00f5ff' },
  { icon: '🔄', title: 'Supplier Diversification', desc: 'DataVault Corp performance below threshold. Recommend onboarding alternative supplier to reduce supply chain risk.', color: '#ffee00' },
  { icon: '📉', title: 'Liquidation Candidate', desc: 'Nano Coating Applicator has 290 units (7x minimum). Initiate clearance sale to free warehouse capacity.', color: '#8b00ff' },
];

export default function AdminAnalytics() {
  return (
    <div className="space-y-5">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-0.5">
          <div className="w-1 h-6 rounded-full bg-neon-cyan" style={{ boxShadow: '0 0 8px rgba(0,245,255,0.8)' }} />
          <h1 className="page-title">Analytics</h1>
        </div>
        <p className="text-white/40 text-sm ml-3">Advanced metrics · Demand forecasting · AI recommendations</p>
      </motion.div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Inventory Turnover', value: '4.2x', sub: '+0.4 vs last quarter', color: '#00f5ff', icon: TrendingUp },
          { label: 'Fill Rate', value: '94.7%', sub: 'Orders fulfilled on time', color: '#00ff88', icon: Target },
          { label: 'Demand Accuracy', value: '87.3%', sub: 'AI forecast precision', color: '#8b00ff', icon: Brain },
          { label: 'Avg Lead Time', value: '3.8 days', sub: '-0.6 days vs last month', color: '#ffee00', icon: Zap },
        ].map((kpi, i) => (
          <motion.div key={i} className="glass-card p-5"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            style={{ borderColor: `${kpi.color}15` }}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-white/40 uppercase tracking-wider">{kpi.label}</p>
              <kpi.icon className="w-4 h-4" style={{ color: kpi.color }} />
            </div>
            <p className="font-display text-2xl font-bold" style={{ color: kpi.color }}>{kpi.value}</p>
            <p className="text-xs text-white/30 mt-1 font-mono">{kpi.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Revenue & demand forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-white">Revenue & Profit</h3>
              <p className="text-xs text-white/30 font-mono">7-month trend</p>
            </div>
            <div className="flex gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-neon-cyan"><span className="w-2 h-2 rounded-full bg-neon-cyan" />Revenue</span>
              <span className="flex items-center gap-1.5 text-neon-green"><span className="w-2 h-2 rounded-full bg-neon-green" />Profit</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="revG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f5ff" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#00f5ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="profG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00ff88" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#00f5ff" strokeWidth={2} fill="url(#revG)" />
              <Area type="monotone" dataKey="profit" name="Profit" stroke="#00ff88" strokeWidth={2} fill="url(#profG)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-white">Demand Forecast</h3>
              <p className="text-xs text-white/30 font-mono">Actual vs AI predicted (8-week)</p>
            </div>
            <span className="badge-purple text-xs">AI Powered</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={demandForecast}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="week" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine x="W4" stroke="rgba(0,245,255,0.3)" strokeDasharray="4 4" label={{ value: 'Now', fill: 'rgba(0,245,255,0.5)', fontSize: 10 }} />
              <Line type="monotone" dataKey="actual" name="Actual" stroke="#00f5ff" strokeWidth={2.5} dot={{ fill: '#00f5ff', r: 4 }} connectNulls={false} />
              <Line type="monotone" dataKey="predicted" name="Predicted" stroke="#8b00ff" strokeWidth={2} strokeDasharray="6 3" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Heatmap + supplier */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h3 className="font-semibold text-white mb-1">Order Activity Heatmap</h3>
          <p className="text-xs text-white/30 font-mono mb-4">Units processed by hour · 7-day window</p>
          <div className="overflow-x-auto">
            <div className="min-w-[400px]">
              <div className="grid grid-cols-8 gap-1 mb-1">
                <div />
                {DAYS.map(d => (
                  <div key={d} className="text-center text-xs text-white/30 font-mono">{d}</div>
                ))}
              </div>
              {heatmapData.map((row, i) => (
                <div key={i} className="grid grid-cols-8 gap-1 mb-1">
                  <div className="flex items-center justify-end pr-2 text-xs text-white/25 font-mono">{row.hour}</div>
                  {DAYS.map(d => (
                    <HeatCell key={d} value={row[d]} max={maxHeat} />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <div className="flex items-center gap-1">
              <div className="w-12 h-2 rounded" style={{ background: 'linear-gradient(90deg, rgba(0,245,255,0.1), rgba(0,245,255,0.9))' }} />
            </div>
            <span className="text-xs text-white/30">Low → High activity</span>
          </div>
        </motion.div>

        <motion.div className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <h3 className="font-semibold text-white mb-1">Supplier Performance</h3>
          <p className="text-xs text-white/30 font-mono mb-4">Delivery · Quality · Cost efficiency</p>
          <ResponsiveContainer width="100%" height={230}>
            <RadarChart data={supplierPerformance}>
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis dataKey="supplier" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} />
              <Radar name="Delivery" dataKey="delivery" stroke="#00f5ff" fill="#00f5ff" fillOpacity={0.12} strokeWidth={1.5} />
              <Radar name="Quality" dataKey="quality" stroke="#00ff88" fill="#00ff88" fillOpacity={0.12} strokeWidth={1.5} />
              <Radar name="Cost" dataKey="cost" stroke="#8b00ff" fill="#8b00ff" fillOpacity={0.12} strokeWidth={1.5} />
              <Tooltip contentStyle={{ background: 'rgba(8,15,24,0.95)', border: '1px solid rgba(0,245,255,0.2)', borderRadius: 8 }} />
            </RadarChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 text-xs mt-1">
            <span className="flex items-center gap-1.5 text-neon-cyan"><span className="w-2 h-2 rounded-full bg-neon-cyan" />Delivery</span>
            <span className="flex items-center gap-1.5 text-neon-green"><span className="w-2 h-2 rounded-full bg-neon-green" />Quality</span>
            <span className="flex items-center gap-1.5 text-purple-400"><span className="w-2 h-2 rounded-full bg-purple-400" />Cost</span>
          </div>
        </motion.div>
      </div>

      {/* AI recommendations */}
      <motion.div className="glass-card p-5"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-lg bg-purple-500/20 flex items-center justify-center">
            <Brain className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <h3 className="font-semibold text-white">AI Recommendations</h3>
            <p className="text-xs text-white/30 font-mono">Generated by Nexus Intelligence Engine · Updated 5 min ago</p>
          </div>
          <span className="ml-auto badge-purple">4 insights</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {aiRecs.map((rec, i) => (
            <motion.div key={i}
              className="p-4 rounded-xl border transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              style={{ background: `${rec.color}08`, borderColor: `${rec.color}20` }}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 + i * 0.08 }}
              whileHover={{ boxShadow: `0 0 20px ${rec.color}15` }}>
              <div className="text-2xl mb-2">{rec.icon}</div>
              <p className="text-sm font-semibold mb-1" style={{ color: rec.color }}>{rec.title}</p>
              <p className="text-xs text-white/50 leading-relaxed">{rec.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
