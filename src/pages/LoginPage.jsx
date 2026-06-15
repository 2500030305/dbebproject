import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Shield, Zap, Lock, Mail, ChevronDown } from 'lucide-react';

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 4 + 4,
  delay: Math.random() * 4,
}));

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [role, setRole] = useState('admin');
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [scanLine, setScanLine] = useState(0);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setScanLine(v => (v + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const fillDemo = (r) => {
    setRole(r);
    setEmail(r === 'admin' ? 'admin@inventory.com' : 'user@inventory.com');
    setPassword(r === 'admin' ? 'admin123' : 'user123');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const result = login(email, password);
    setLoading(false);
    if (result.success) {
      toast.success(`Welcome back, ${result.user.name}!`);
      navigate(result.user.role === 'admin' ? '/admin' : '/user');
    } else {
      toast.error('Access Denied — Invalid Credentials');
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center relative overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 245, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 245, 255, 0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Scan line effect */}
      <div
        className="absolute left-0 right-0 h-px pointer-events-none z-10 transition-none"
        style={{
          top: `${scanLine}%`,
          background: 'linear-gradient(90deg, transparent, rgba(0, 245, 255, 0.4), transparent)',
          boxShadow: '0 0 10px rgba(0, 245, 255, 0.3)',
        }}
      />

      {/* Particles */}
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-neon-cyan"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, opacity: 0.3 }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0, 245, 255, 0.06) 0%, transparent 70%)' }}
      />

      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-neon-cyan/20 m-8" />
      <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-neon-cyan/20 m-8" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-neon-cyan/20 m-8" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-neon-cyan/20 m-8" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-20 w-full max-w-md mx-4"
      >
        {/* Logo area */}
        <div className="text-center mb-8">
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 relative"
            style={{ background: 'rgba(0, 245, 255, 0.1)', border: '1px solid rgba(0, 245, 255, 0.3)' }}
            animate={{ boxShadow: ['0 0 10px rgba(0,245,255,0.2)', '0 0 30px rgba(0,245,255,0.5)', '0 0 10px rgba(0,245,255,0.2)'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Zap className="w-8 h-8 text-neon-cyan" />
          </motion.div>
          <h1 className="font-display text-3xl font-bold text-white tracking-widest">
            NEX<span className="text-neon-cyan" style={{ textShadow: '0 0 20px rgba(0,245,255,0.8)' }}>US</span>
          </h1>
          <p className="text-white/40 text-sm mt-1 font-mono tracking-wider">INVENTORY INTELLIGENCE PLATFORM</p>
        </div>

        {/* Login card */}
        <div
          className="rounded-2xl p-8 relative overflow-hidden"
          style={{
            background: 'rgba(8, 15, 24, 0.8)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(0, 245, 255, 0.15)',
            boxShadow: '0 25px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,245,255,0.05), inset 0 1px 0 rgba(0,245,255,0.1)',
          }}
        >
          {/* Card inner glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.4), transparent)' }}
          />

          <h2 className="text-xl font-semibold text-white mb-1">System Access</h2>
          <p className="text-white/40 text-sm mb-6">Enter your credentials to authenticate</p>

          {/* Role selector */}
          <div className="mb-5">
            <label className="text-xs text-white/40 uppercase tracking-widest mb-2 block">Access Level</label>
            <div className="relative">
              <select
                value={role}
                onChange={e => { setRole(e.target.value); setEmail(''); setPassword(''); }}
                className="input-cyber appearance-none pr-10 text-white/80"
                style={{ background: 'rgba(5, 11, 18, 0.8)' }}
              >
                <option value="admin">⬡ Administrator</option>
                <option value="user">◯ Standard User</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-widest mb-2 block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="operator@nexus.io"
                  className="input-cyber pl-10"
                  required
                  style={{ background: 'rgba(5, 11, 18, 0.8)' }}
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-white/40 uppercase tracking-widest mb-2 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-cyber pl-10 pr-10"
                  required
                  style={{ background: 'rgba(5, 11, 18, 0.8)' }}
                />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div
                  className={`w-4 h-4 rounded border transition-all ${remember ? 'bg-neon-cyan/20 border-neon-cyan/60' : 'border-white/20'}`}
                  onClick={() => setRemember(!remember)}
                >
                  {remember && <div className="w-full h-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-neon-cyan rounded-sm" />
                  </div>}
                </div>
                <span className="text-sm text-white/50 group-hover:text-white/70 transition-colors">Remember session</span>
              </label>
              <span className="text-sm text-neon-cyan/60 hover:text-neon-cyan cursor-pointer transition-colors">Forgot access?</span>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-dark-900 relative overflow-hidden transition-all duration-200 mt-2"
              style={{
                background: loading ? 'rgba(0, 245, 255, 0.3)' : 'linear-gradient(135deg, #00f5ff, #0080ff)',
                boxShadow: loading ? 'none' : '0 0 30px rgba(0, 245, 255, 0.4)',
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div key="loading" className="flex items-center justify-center gap-2"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <div className="w-4 h-4 border-2 border-dark-900/50 border-t-dark-900 rounded-full animate-spin" />
                    <span>Authenticating...</span>
                  </motion.div>
                ) : (
                  <motion.div key="text" className="flex items-center justify-center gap-2"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Shield className="w-4 h-4" />
                    <span>Initialize Access</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 pt-5 border-t border-white/5">
            <p className="text-xs text-white/30 uppercase tracking-widest text-center mb-3">Demo Credentials</p>
            <div className="grid grid-cols-2 gap-2">
              <motion.button
                onClick={() => fillDemo('admin')}
                className="p-3 rounded-lg text-left transition-all duration-200"
                style={{ background: 'rgba(0, 245, 255, 0.05)', border: '1px solid rgba(0, 245, 255, 0.1)' }}
                whileHover={{ background: 'rgba(0, 245, 255, 0.1)', borderColor: 'rgba(0, 245, 255, 0.3)' }}
              >
                <p className="text-xs text-neon-cyan font-semibold font-mono">⬡ ADMIN</p>
                <p className="text-xs text-white/40 mt-0.5 font-mono truncate">admin@inventory.com</p>
                <p className="text-xs text-white/30 font-mono">admin123</p>
              </motion.button>
              <motion.button
                onClick={() => fillDemo('user')}
                className="p-3 rounded-lg text-left transition-all duration-200"
                style={{ background: 'rgba(0, 255, 136, 0.05)', border: '1px solid rgba(0, 255, 136, 0.1)' }}
                whileHover={{ background: 'rgba(0, 255, 136, 0.1)', borderColor: 'rgba(0, 255, 136, 0.3)' }}
              >
                <p className="text-xs text-neon-green font-semibold font-mono">◯ USER</p>
                <p className="text-xs text-white/40 mt-0.5 font-mono truncate">user@inventory.com</p>
                <p className="text-xs text-white/30 font-mono">user123</p>
              </motion.button>
            </div>
          </div>
        </div>

        <p className="text-center text-white/20 text-xs mt-4 font-mono">
          NEXUS v4.2.1 • CLASSIFIED SYSTEM • AUTHORIZED ACCESS ONLY
        </p>
      </motion.div>
    </div>
  );
}
