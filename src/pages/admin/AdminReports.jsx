import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, TrendingUp, Package, DollarSign, Truck, BarChart3, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { monthlyRevenue } from '../../data/mockData';
import toast from 'react-hot-toast';

const reportTypes = [
  { id: 'inventory', title: 'Inventory Summary', desc: 'Complete stock levels, SKU counts, and warehouse utilization', icon: Package, color: '#00f5ff', size: '2.4 MB' },
  { id: 'revenue', title: 'Revenue Report', desc: 'Monthly and quarterly revenue breakdown with profit margins', icon: DollarSign, color: '#00ff88', size: '1.8 MB' },
  { id: 'supplier', title: 'Supplier Performance', desc: 'On-time delivery rates, quality scores, and cost analysis', icon: Truck, color: '#8b00ff', size: '1.2 MB' },
  { id: 'demand', title: 'Demand Forecast', desc: 'AI-generated demand predictions for next 30/60/90 days', icon: TrendingUp, color: '#ffee00', size: '3.1 MB' },
  { id: 'orders', title: 'Order Analytics', desc: 'Fulfillment rates, lead times, and order status breakdown', icon: BarChart3, color: '#ff8800', size: '2.0 MB' },
  { id: 'kpi', title: 'KPI Dashboard', desc: 'Executive summary of all key performance indicators', icon: FileText, color: '#ff0080', size: '0.9 MB' },
];

const kpis = [
  { label: 'Total Revenue', value: '$4.68M', change: '+19.2%', positive: true },
  { label: 'Gross Profit', value: '$1.39M', change: '+22.8%', positive: true },
  { label: 'Inventory Value', value: '$8.24M', change: '+5.4%', positive: true },
  { label: 'Order Fulfillment', value: '94.7%', change: '-0.8%', positive: false },
  { label: 'Stock Turnover', value: '4.2x', change: '+0.4x', positive: true },
  { label: 'Return Rate', value: '2.3%', change: '-0.5%', positive: true },
];

export default function AdminReports() {
  const [tab, setTab] = useState('monthly');

  const handleDownload = (report) => {
    toast.success(`Downloading ${report.title}...`);
  };

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-0.5">
          <div className="w-1 h-6 rounded-full bg-neon-cyan" style={{ boxShadow: '0 0 8px rgba(0,245,255,0.8)' }} />
          <h1 className="page-title">Reports</h1>
        </div>
        <p className="text-white/40 text-sm ml-3">Generate and download comprehensive inventory reports</p>
      </motion.div>

      {/* Period tabs */}
      <motion.div className="flex gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        {['weekly', 'monthly', 'quarterly', 'yearly'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${tab === t ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30' : 'text-white/40 hover:text-white bg-white/5 border border-white/5'}`}>
            {t}
          </button>
        ))}
      </motion.div>

      {/* KPI summary */}
      <motion.div className="glass-card p-5"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-4 h-4 text-neon-cyan" />
          <h3 className="font-semibold text-white">KPI Summary</h3>
          <span className="text-xs text-white/30 ml-1 capitalize font-mono">— {tab} report</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-5">
          {kpis.map((kpi, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.05 }}>
              <p className="text-xs text-white/30 mb-1">{kpi.label}</p>
              <p className="font-display text-lg font-bold text-white">{kpi.value}</p>
              <p className={`text-xs font-mono font-medium ${kpi.positive ? 'text-neon-green' : 'text-red-400'}`}>{kpi.change}</p>
            </motion.div>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={monthlyRevenue}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
            <Tooltip contentStyle={{ background: 'rgba(8,15,24,0.95)', border: '1px solid rgba(0,245,255,0.2)', borderRadius: 8, fontSize: 12 }} />
            <Bar dataKey="revenue" name="Revenue" fill="#00f5ff" opacity={0.7} radius={[3, 3, 0, 0]} />
            <Bar dataKey="profit" name="Profit" fill="#00ff88" opacity={0.7} radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Report cards */}
      <div>
        <h3 className="section-title mb-3">Available Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {reportTypes.map((report, i) => (
            <motion.div key={report.id} className="glass-card p-5 hover:border-white/10 transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.07 }}
              style={{ borderColor: `${report.color}10` }}
              whileHover={{ y: -2, boxShadow: `0 12px 40px rgba(0,0,0,0.5), 0 0 0 1px ${report.color}15` }}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${report.color}15`, border: `1px solid ${report.color}25` }}>
                  <report.icon className="w-5 h-5" style={{ color: report.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-white text-sm">{report.title}</h4>
                  <p className="text-xs text-white/40 mt-0.5 leading-relaxed">{report.desc}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-white/25 font-mono">{report.size}</span>
                  <span className="text-xs text-white/25 font-mono uppercase">PDF</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toast.success(`Generating ${report.title} preview...`)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-white/50 bg-white/5 hover:bg-white/10 border border-white/5 transition-all">
                    Preview
                  </button>
                  <button onClick={() => handleDownload(report)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                    style={{ background: `${report.color}15`, color: report.color, border: `1px solid ${report.color}25` }}>
                    <Download className="w-3 h-3" /> Download
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
