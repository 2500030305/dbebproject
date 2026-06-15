import { motion } from 'framer-motion';
import { Truck, Star, Globe, Mail, Phone, Package } from 'lucide-react';
import { suppliers } from '../../data/mockData';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <Star key={s} className={`w-3 h-3 ${s <= Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-white/15'}`} />
      ))}
      <span className="text-xs font-mono text-white/50 ml-1">{rating}</span>
    </div>
  );
}

export default function AdminSuppliers() {
  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-0.5">
          <div className="w-1 h-6 rounded-full bg-neon-cyan" style={{ boxShadow: '0 0 8px rgba(0,245,255,0.8)' }} />
          <h1 className="page-title">Suppliers</h1>
        </div>
        <p className="text-white/40 text-sm ml-3">{suppliers.length} registered suppliers · {suppliers.filter(s => s.status === 'Active').length} active</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {suppliers.map((s, i) => (
          <motion.div key={s.id}
            className="glass-card p-5 hover:border-neon-cyan/15 transition-all duration-300 group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -2 }}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-neon-cyan/10 flex items-center justify-center border border-neon-cyan/20">
                  <Truck className="w-5 h-5 text-neon-cyan" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm">{s.name}</h3>
                  <StarRating rating={s.rating} />
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${s.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                {s.status}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-xs text-white/50">
                <Mail className="w-3.5 h-3.5 text-white/20" />
                <span className="truncate">{s.email}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/50">
                <Phone className="w-3.5 h-3.5 text-white/20" />
                <span>{s.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/50">
                <Globe className="w-3.5 h-3.5 text-white/20" />
                <span>{s.country}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
              <div>
                <p className="text-xs text-white/30">Products</p>
                <p className="font-semibold text-white flex items-center gap-1 mt-0.5">
                  <Package className="w-3.5 h-3.5 text-neon-cyan" />
                  {s.products}
                </p>
              </div>
              <div>
                <p className="text-xs text-white/30">On-Time Delivery</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="flex-1 h-1.5 rounded-full bg-dark-500">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: s.onTime >= 90 ? '#00ff88' : s.onTime >= 80 ? '#ffee00' : '#ff4444', boxShadow: `0 0 6px ${s.onTime >= 90 ? '#00ff88' : '#ffee00'}60` }}
                      initial={{ width: 0 }}
                      animate={{ width: `${s.onTime}%` }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                    />
                  </div>
                  <span className="text-xs font-mono font-bold text-white">{s.onTime}%</span>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <button className="flex-1 py-1.5 rounded-lg text-xs font-medium btn-primary text-center">Contact</button>
              <button className="flex-1 py-1.5 rounded-lg text-xs font-medium text-white/50 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 transition-all text-center">View Orders</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
