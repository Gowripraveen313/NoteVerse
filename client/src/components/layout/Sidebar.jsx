import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Settings, LogOut } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

const Sidebar = () => {
  const { logout } = useAuthStore();
  const { t } = useTranslation();

  const navItems = [
    { icon: <Home size={20} />, label: t('nav.notes'), path: '/dashboard' },
  ];

  return (
    <div className="w-16 md:w-64 h-full bg-[#111111] border-r border-nv-border flex flex-col justify-between py-6 transition-all duration-300">
      
      {/* Logo Area */}
      <div className="px-4 mb-8 flex items-center justify-center md:justify-start gap-3">
        <motion.div 
          className="w-8 h-8 rounded-lg bg-gradient-to-br from-nv-accent to-nv-violet flex items-center justify-center text-white font-display font-bold text-sm shadow-[0_0_15px_rgba(0,212,255,0.3)] shrink-0"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          N
        </motion.div>
        <span className="hidden md:block font-display font-bold text-lg tracking-tight">NoteVerse</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 md:px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-2 md:px-3 py-2.5 rounded-lg transition-colors group relative overflow-hidden",
              isActive 
                ? "bg-white/10 text-white" 
                : "text-nv-muted hover:bg-white/5 hover:text-white"
            )}
            title={item.label}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-nv-accent rounded-r-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="shrink-0">{item.icon}</span>
                <span className="hidden md:block font-medium text-sm">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="px-2 md:px-4 space-y-2">
        <NavLink
            to="/settings"
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-2 md:px-3 py-2.5 rounded-lg transition-colors",
              isActive 
                ? "bg-white/10 text-white" 
                : "text-nv-muted hover:bg-white/5 hover:text-white"
            )}
            title={t('nav.settings')}
          >
            <span className="shrink-0"><Settings size={20} /></span>
            <span className="hidden md:block font-medium text-sm">{t('nav.settings')}</span>
        </NavLink>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-2 md:px-3 py-2.5 rounded-lg text-nv-muted hover:bg-red-500/10 hover:text-red-400 transition-colors"
          title={t('nav.logout')}
        >
          <span className="shrink-0"><LogOut size={20} /></span>
          <span className="hidden md:block font-medium text-sm">{t('nav.logout')}</span>
        </button>
      </div>

    </div>
  );
};

export default Sidebar;
