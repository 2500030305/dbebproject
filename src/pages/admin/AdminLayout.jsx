import { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import {
  LayoutDashboard, Package, BarChart3, ShoppingCart, Truck,
  Bell, Users, FileText, Settings, LogOut, Zap, Menu, X,
  ChevronRight, Search, Moon, Sun
} from 'lucide-react';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/inventory', label: 'Inventory', icon: Package },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart, badge: 3 },
  { to: '/admin/suppliers', label: 'Suppliers', icon: Truck },
  { to: '/admin/alerts', label: 'Alerts', icon: Bell, badge: 5 },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/reports', label: 'Reports', icon: FileText },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="font-mono text-xs text-white/30 text-center">
      <div className="text-neon-cyan/60 text-sm">{time.toLocaleTimeString()}</div>
      <div>{time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
    </div>
  );
}

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Session terminated');
    navigate('/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-white/5 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(0,245,255,0.1)', border: '1px solid rgba(0,245,255,0.3)', boxShadow: '0 0 15px rgba(0,245,255,0.2)' }}>
          <Zap className="w-4 h-4 text-neon-cyan" />
        </div>
        {!collapsed && (
          <div>
            <div className="font-display text-base font-bold text-white tracking-widest">NEX<span className="text-neon-cyan">US</span></div>
            <div className="text-xs text-white/30 font-mono">ADMIN CONTROL</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        {!collapsed && <div className="px-3 mb-3 text-xs text-white/20 uppercase tracking-widest font-semibold">Navigation</div>}
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center ${collapsed ? 'justify-center' : 'gap-3'} px-3 py-2.5 rounded-lg transition-all duration-200 cursor-pointer relative group ${isActive
                ? 'text-neon-cyan bg-neon-cyan/10 border border-neon-cyan/20'
                : 'text-white/50 hover:text-white hover:bg-white/5'
              }`
            }
            style={({ isActive }) => isActive ? { boxShadow: '0 0 15px rgba(0,245,255,0.1)' } : {}}
          >
            <item.icon className="w-4 h-4 flex-shrink-0" />
            {!collapsed && (
              <>
                <span className="text-sm font-medium flex-1">{item.label}</span>
                {item.badge && (
                  <span className="bg-neon-cyan/20 text-neon-cyan text-xs px-1.5 py-0.5 rounded-full font-mono border border-neon-cyan/20">
                    {item.badge}
                  </span>
                )}
              </>
            )}
            {collapsed && item.badge && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-neon-cyan rounded-full border border-dark-800" />
            )}
          </NavLink>
        ))}
      </nav>

      {/* Clock */}
      {!collapsed && (
        <div className="px-4 py-3 border-t border-white/5">
          <Clock />
        </div>
      )}

      {/* User info & logout */}
      <div className="p-3 border-t border-white/5">
        {!collapsed && (
          <div className="flex items-center gap-3 px-2 py-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-neon-cyan/20 flex items-center justify-center text-neon-cyan text-xs font-bold flex-shrink-0">
              {user?.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">{user?.name}</div>
              <div className="text-xs text-white/30 truncate font-mono">{user?.email}</div>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'} w-full px-3 py-2.5 rounded-lg text-red-400/70 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200 text-sm font-medium`}
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          {!collapsed && 'Logout'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-dark-900 overflow-hidden">
      {/* Desktop Sidebar */}
      <motion.aside
        className="hidden md:flex flex-col flex-shrink-0 relative"
        style={{
          background: 'rgba(5, 11, 18, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(255,255,255,0.05)',
        }}
        animate={{ width: collapsed ? 64 : 240 }}
        transition={{ duration: 0.2 }}
      >
        <SidebarContent />
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-dark-600 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors z-10"
        >
          <ChevronRight className={`w-3 h-3 transition-transform ${collapsed ? '' : 'rotate-180'}`} />
        </button>
      </motion.aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-black/60 md:hidden"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)} />
            <motion.aside className="fixed left-0 top-0 bottom-0 w-60 z-50 md:hidden flex flex-col"
              style={{ background: 'rgba(5, 11, 18, 0.98)', backdropFilter: 'blur(20px)', borderRight: '1px solid rgba(255,255,255,0.05)' }}
              initial={{ x: -240 }} animate={{ x: 0 }} exit={{ x: -240 }}
              transition={{ duration: 0.2 }}>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="h-14 flex items-center gap-4 px-4 flex-shrink-0"
          style={{ background: 'rgba(5,11,18,0.7)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <button onClick={() => setMobileOpen(true)} className="md:hidden text-white/50 hover:text-white">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1 max-w-sm">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                placeholder="Search inventory..."
                className="w-full bg-white/5 border border-white/8 rounded-lg pl-9 pr-4 py-1.5 text-sm text-white/70 placeholder-white/25 outline-none focus:border-neon-cyan/30"
              />
            </div>
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <button className="relative text-white/40 hover:text-white/70 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-neon-cyan rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-lg bg-neon-cyan/20 flex items-center justify-center text-neon-cyan text-xs font-bold cursor-pointer border border-neon-cyan/20">
              {user?.avatar}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
