import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Package } from 'lucide-react';
import { products } from '../../data/mockData';

const STATUS_COLORS = {
  'In Stock': { bg: 'rgba(0,255,136,0.1)', text: '#00ff88', border: 'rgba(0,255,136,0.2)' },
  'Low Stock': { bg: 'rgba(255,238,0,0.1)', text: '#ffee00', border: 'rgba(255,238,0,0.2)' },
  'Out of Stock': { bg: 'rgba(255,68,68,0.1)', text: '#ff4444', border: 'rgba(255,68,68,0.2)' },
  'Overstock': { bg: 'rgba(139,0,255,0.1)', text: '#a855f7', border: 'rgba(139,0,255,0.2)' },
};

export default function UserInventory() {
  const [search, setSearch] = useState('');

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-0.5">
          <div className="w-1 h-6 rounded-full bg-neon-green" style={{ boxShadow: '0 0 8px rgba(0,255,136,0.8)' }} />
          <h1 className="page-title">Inventory</h1>
        </div>
        <p className="text-white/40 text-sm ml-3">Browse available stock items</p>
      </motion.div>

      <motion.div className="glass-card p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search products..." className="input-cyber pl-9 text-sm" />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((p, i) => {
          const sc = STATUS_COLORS[p.status] || STATUS_COLORS['In Stock'];
          const pct = Math.min(100, (p.quantity / Math.max(p.minStock * 3, 1)) * 100);
          return (
            <motion.div key={p.id} className="glass-card p-5 hover:border-white/10 transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              whileHover={{ y: -2 }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{p.image}</span>
                  <div>
                    <p className="font-semibold text-white text-sm leading-tight">{p.name}</p>
                    <p className="text-xs text-white/30 font-mono mt-0.5">{p.sku}</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0"
                  style={{ background: sc.bg, color: sc.text, border: `1px solid ${sc.border}` }}>
                  {p.status}
                </span>
              </div>

              <div className="space-y-1 mb-3">
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">Category</span>
                  <span className="text-white/70">{p.category}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">Available</span>
                  <span className="font-mono font-bold" style={{ color: sc.text }}>{p.quantity} units</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">Warehouse</span>
                  <span className="text-white/50 font-mono">{p.warehouse}</span>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/30">Stock Level</span>
                  <span className="font-mono" style={{ color: sc.text }}>{Math.round(pct)}%</span>
                </div>
                <div className="progress-bar">
                  <motion.div className="progress-fill"
                    style={{ backgroundColor: sc.text, boxShadow: `0 0 8px ${sc.text}60` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ delay: 0.2 + i * 0.04, duration: 0.8 }} />
                </div>
              </div>

              <button
                disabled={p.status === 'Out of Stock'}
                className={`w-full py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${p.status === 'Out of Stock'
                  ? 'bg-white/5 text-white/20 cursor-not-allowed border border-white/5'
                  : 'bg-neon-green/10 text-neon-green border border-neon-green/20 hover:bg-neon-green/20'}`}>
                {p.status === 'Out of Stock' ? 'Unavailable' : '+ Request Stock'}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
