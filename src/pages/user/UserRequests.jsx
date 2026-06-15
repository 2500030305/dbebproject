import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, Plus, X, Send } from 'lucide-react';
import { userRequests as initialRequests, products } from '../../data/mockData';
import toast from 'react-hot-toast';

const STATUS_COLORS = {
  'Approved': { bg: 'rgba(0,255,136,0.1)', text: '#00ff88', border: 'rgba(0,255,136,0.2)' },
  'Pending': { bg: 'rgba(255,238,0,0.1)', text: '#ffee00', border: 'rgba(255,238,0,0.2)' },
  'Rejected': { bg: 'rgba(255,68,68,0.1)', text: '#ff4444', border: 'rgba(255,68,68,0.2)' },
};

const URGENCIES = ['Low', 'Medium', 'High', 'Critical'];
const URGENCY_COLORS = { Low: '#00ff88', Medium: '#ffee00', High: '#ff8800', Critical: '#ff4444' };

function NewRequestModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({ product: '', quantity: 1, urgency: 'Medium', notes: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.product) { toast.error('Please select a product'); return; }
    onSubmit(form);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div className="modal-content"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-semibold text-white text-lg">New Stock Request</h2>
            <p className="text-xs text-white/30 font-mono mt-0.5">Submit a request for inventory items</p>
          </div>
          <button onClick={onClose} className="text-white/40 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-white/40 uppercase tracking-widest mb-2 block">Product</label>
            <select value={form.product} onChange={e => setForm(f => ({ ...f, product: e.target.value }))}
              className="input-cyber appearance-none" required>
              <option value="">Select a product...</option>
              {products.filter(p => p.status !== 'Out of Stock').map(p => (
                <option key={p.id} value={p.name}>{p.name} ({p.quantity} available)</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-widest mb-2 block">Quantity</label>
              <input type="number" min="1" value={form.quantity}
                onChange={e => setForm(f => ({ ...f, quantity: parseInt(e.target.value) || 1 }))}
                className="input-cyber" />
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-widest mb-2 block">Urgency</label>
              <select value={form.urgency} onChange={e => setForm(f => ({ ...f, urgency: e.target.value }))}
                className="input-cyber appearance-none">
                {URGENCIES.map(u => <option key={u}>{u}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs text-white/40 uppercase tracking-widest mb-2 block">Notes (optional)</label>
            <textarea value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
              className="input-cyber resize-none h-20" placeholder="Add any relevant notes..." />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 btn-danger">Cancel</button>
            <button type="submit" className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-semibold text-sm text-dark-900 transition-all"
              style={{ background: 'linear-gradient(135deg, #00ff88, #00c864)', boxShadow: '0 0 20px rgba(0,255,136,0.3)' }}>
              <Send className="w-4 h-4" /> Submit Request
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default function UserRequests() {
  const [requests, setRequests] = useState(initialRequests);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('All');

  const handleSubmit = (form) => {
    const newReq = {
      id: `REQ-00${requests.length + 6}`,
      product: form.product,
      quantity: form.quantity,
      status: 'Pending',
      date: new Date().toISOString().slice(0, 10),
      urgency: form.urgency,
    };
    setRequests(prev => [newReq, ...prev]);
    toast.success('Request submitted successfully!');
  };

  const filtered = filter === 'All' ? requests : requests.filter(r => r.status === filter);

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="w-1 h-6 rounded-full bg-neon-green" style={{ boxShadow: '0 0 8px rgba(0,255,136,0.8)' }} />
            <h1 className="page-title">Requests</h1>
          </div>
          <p className="text-white/40 text-sm ml-3">{requests.length} total · {requests.filter(r => r.status === 'Pending').length} pending</p>
        </div>
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-dark-900 font-semibold text-sm transition-all duration-200"
          style={{ background: 'linear-gradient(135deg, #00ff88, #00c864)', boxShadow: '0 0 20px rgba(0,255,136,0.3)' }}>
          <Plus className="w-4 h-4" /> New Request
        </button>
      </motion.div>

      {/* Status summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Approved', count: requests.filter(r => r.status === 'Approved').length, color: '#00ff88' },
          { label: 'Pending', count: requests.filter(r => r.status === 'Pending').length, color: '#ffee00' },
          { label: 'Rejected', count: requests.filter(r => r.status === 'Rejected').length, color: '#ff4444' },
        ].map((s, i) => (
          <motion.div key={i} className="glass-card p-4 text-center"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <p className="font-display text-3xl font-bold" style={{ color: s.color }}>{s.count}</p>
            <p className="text-xs text-white/40 mt-1 uppercase tracking-wider">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Filter tabs */}
      <motion.div className="flex gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        {['All', 'Pending', 'Approved', 'Rejected'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === f ? 'bg-neon-green/20 text-neon-green border border-neon-green/30' : 'text-white/40 hover:text-white bg-white/5 border border-white/5'}`}>
            {f}
          </button>
        ))}
      </motion.div>

      {/* Requests list */}
      <div className="space-y-3">
        <AnimatePresence>
          {filtered.map((r, i) => {
            const sc = STATUS_COLORS[r.status];
            const uc = URGENCY_COLORS[r.urgency];
            return (
              <motion.div key={r.id} className="glass-card p-4 flex items-center gap-4"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.005 }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: sc.bg, border: `1px solid ${sc.border}` }}>
                  <ClipboardList className="w-5 h-5" style={{ color: sc.text }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-xs font-mono text-neon-cyan/60">{r.id}</p>
                    <div className="w-1 h-1 rounded-full bg-white/20" />
                    <p className="text-xs text-white/30 font-mono">{r.date}</p>
                  </div>
                  <p className="font-medium text-white/90 text-sm truncate">{r.product}</p>
                  <p className="text-xs text-white/40 mt-0.5">{r.quantity} units requested</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs text-white/30">Urgency</p>
                    <p className="text-xs font-semibold mt-0.5" style={{ color: uc }}>{r.urgency}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{ background: sc.bg, color: sc.text, border: `1px solid ${sc.border}` }}>
                    {r.status}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {filtered.length === 0 && (
          <div className="glass-card py-16 text-center">
            <ClipboardList className="w-10 h-10 text-white/10 mx-auto mb-3" />
            <p className="text-white/30 text-sm">No requests found</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {showModal && <NewRequestModal onClose={() => setShowModal(false)} onSubmit={handleSubmit} />}
      </AnimatePresence>
    </div>
  );
}
