import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Search, Eye, Check, X, TrendingUp, Clock, Package, Truck } from 'lucide-react';
import { orders as initialOrders } from '../../data/mockData';
import toast from 'react-hot-toast';

const STATUS_MAP = {
  'Pending': { color: '#ffee00', bg: 'rgba(255,238,0,0.1)', border: 'rgba(255,238,0,0.2)' },
  'Processing': { color: '#00f5ff', bg: 'rgba(0,245,255,0.1)', border: 'rgba(0,245,255,0.2)' },
  'Shipped': { color: '#8b00ff', bg: 'rgba(139,0,255,0.1)', border: 'rgba(139,0,255,0.2)' },
  'Delivered': { color: '#00ff88', bg: 'rgba(0,255,136,0.1)', border: 'rgba(0,255,136,0.2)' },
  'Cancelled': { color: '#ff4444', bg: 'rgba(255,68,68,0.1)', border: 'rgba(255,68,68,0.2)' },
};

const PRIORITY_MAP = {
  'Critical': '#ff4444',
  'High': '#ff8800',
  'Medium': '#ffee00',
  'Low': '#00ff88',
};

export default function AdminOrders() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const updateStatus = (id, newStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
    toast.success(`Order ${id} updated to ${newStatus}`);
  };

  const filtered = orders.filter(o => {
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase()) || o.product.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || o.status === filter;
    return matchSearch && matchFilter;
  });

  const stats = [
    { label: 'Total Orders', value: orders.length, icon: ShoppingCart, color: '#00f5ff' },
    { label: 'Pending', value: orders.filter(o => o.status === 'Pending').length, icon: Clock, color: '#ffee00' },
    { label: 'In Transit', value: orders.filter(o => o.status === 'Shipped').length, icon: Truck, color: '#8b00ff' },
    { label: 'Delivered', value: orders.filter(o => o.status === 'Delivered').length, icon: Check, color: '#00ff88' },
  ];

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-0.5">
          <div className="w-1 h-6 rounded-full bg-neon-cyan" style={{ boxShadow: '0 0 8px rgba(0,245,255,0.8)' }} />
          <h1 className="page-title">Orders</h1>
        </div>
        <p className="text-white/40 text-sm ml-3">Manage and track all inventory orders</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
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

      {/* Filters */}
      <motion.div className="glass-card p-4 flex flex-col sm:flex-row gap-3"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search orders, customers, products..."
            className="input-cyber pl-9 text-sm" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All', 'Pending', 'Processing', 'Shipped', 'Delivered'].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === s ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30' : 'text-white/40 hover:text-white bg-white/5 border border-white/5'}`}>
              {s}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Table */}
      <motion.div className="glass-card overflow-hidden"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                {['Order ID', 'Product', 'Customer', 'Qty', 'Total', 'Priority', 'Status', 'Date', 'Actions'].map(h => (
                  <th key={h} className="table-header">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filtered.map((o, i) => {
                  const sc = STATUS_MAP[o.status] || STATUS_MAP['Pending'];
                  const pc = PRIORITY_MAP[o.priority];
                  return (
                    <motion.tr key={o.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="table-row">
                      <td className="table-cell font-mono text-neon-cyan/70 text-xs">{o.id}</td>
                      <td className="table-cell">
                        <span className="font-medium text-white/80 text-xs truncate block max-w-[150px]">{o.product}</span>
                      </td>
                      <td className="table-cell text-white/60 text-xs">{o.customer}</td>
                      <td className="table-cell font-mono text-white text-center">{o.quantity}</td>
                      <td className="table-cell font-mono font-semibold text-neon-green text-xs">${o.total.toLocaleString()}</td>
                      <td className="table-cell">
                        <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: pc, boxShadow: `0 0 4px ${pc}` }} />
                          <span className="text-xs font-medium" style={{ color: pc }}>{o.priority}</span>
                        </div>
                      </td>
                      <td className="table-cell">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                          style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>
                          {o.status}
                        </span>
                      </td>
                      <td className="table-cell text-white/30 text-xs font-mono">{o.date}</td>
                      <td className="table-cell">
                        <div className="flex items-center gap-1">
                          {o.status === 'Pending' && (
                            <button onClick={() => updateStatus(o.id, 'Processing')}
                              className="px-2 py-1 rounded text-xs bg-neon-cyan/10 text-neon-cyan hover:bg-neon-cyan/20 border border-neon-cyan/20 transition-all">
                              Process
                            </button>
                          )}
                          {o.status === 'Processing' && (
                            <button onClick={() => updateStatus(o.id, 'Shipped')}
                              className="px-2 py-1 rounded text-xs bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 border border-purple-500/20 transition-all">
                              Ship
                            </button>
                          )}
                          {o.status === 'Shipped' && (
                            <button onClick={() => updateStatus(o.id, 'Delivered')}
                              className="px-2 py-1 rounded text-xs bg-neon-green/10 text-neon-green hover:bg-neon-green/20 border border-neon-green/20 transition-all">
                              Deliver
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <ShoppingCart className="w-10 h-10 text-white/10 mx-auto mb-3" />
              <p className="text-white/30 text-sm">No orders found</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
