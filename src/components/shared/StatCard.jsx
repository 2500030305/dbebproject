import { motion } from 'framer-motion';
import { useCounter } from '../../hooks/useCounter';

export default function StatCard({ title, value, icon: Icon, trend, trendLabel, color = '#00f5ff', prefix = '', suffix = '', delay = 0 }) {
  const numericValue = typeof value === 'number' ? value : parseInt(String(value).replace(/[^0-9]/g, '')) || 0;
  const counted = useCounter(numericValue, 1500);
  const isPositive = trend > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="glass-card p-5 relative overflow-hidden group hover:border-white/10 transition-all duration-300"
      style={{ borderColor: `${color}15` }}
      whileHover={{ y: -2, boxShadow: `0 12px 40px rgba(0,0,0,0.5), 0 0 0 1px ${color}20` }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at top right, ${color}08 0%, transparent 60%)` }} />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${color}40, transparent)` }} />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs text-white/40 uppercase tracking-widest font-semibold mb-2">{title}</p>
          <div className="flex items-baseline gap-1">
            {prefix && <span className="text-white/50 text-lg">{prefix}</span>}
            <span className="font-display text-2xl font-bold text-white">
              {typeof value === 'number' ? counted.toLocaleString() : value}
            </span>
            {suffix && <span className="text-white/50 text-sm">{suffix}</span>}
          </div>
          {trend !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${isPositive ? 'text-neon-green' : 'text-red-400'}`}>
              <span>{isPositive ? '▲' : '▼'} {Math.abs(trend)}%</span>
              <span className="text-white/30">{trendLabel || 'vs last month'}</span>
            </div>
          )}
        </div>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${color}15`, border: `1px solid ${color}25`, boxShadow: `0 0 15px ${color}15` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
      </div>
    </motion.div>
  );
}
