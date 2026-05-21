import React, { useState, useRef, useEffect } from 'react';
import useAuthStore from '../../store/useAuthStore';
import useNotebookStore from '../../store/useNotebookStore';
import { Search, Bell, LogOut, Settings, User as UserIcon, ChevronDown, Languages, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

const TopBar = ({ title = "Dashboard", actions }) => {
  const { user, logout, language, setLanguage } = useAuthStore();
  const { searchQuery, setSearchQuery } = useNotebookStore();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi (हिंदी)' },
    { code: 'ml', name: 'Malayalam (മലയാളം)' },
    { code: 'ta', name: 'Tamil (தமிழ்)' },
    { code: 'kn', name: 'Kannada (ಕನ್ನಡ)' },
    { code: 'te', name: 'Telugu (తెలుగు)' },
    { code: 'fr', name: 'French (Français)' },
    { code: 'zh', name: 'Mandarin (中文)' },
  ];

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/auth');
  };

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="h-16 border-b border-nv-border bg-[#080808]/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-6"
    >
      <div className="flex items-center gap-4">
        {/* Support both string and component titles */}
        {typeof title === 'string' ? (
          <h1 className="font-display font-semibold text-xl hidden sm:block">
            {title === "Dashboard" ? t('nav.notes') : title === "Library" ? t('nav.library') : title}
          </h1>
        ) : (
          title
        )}
      </div>

      <div className="flex items-center gap-4">
        {actions}
        
        {/* Search */}
        <div className="relative hidden md:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className={searchQuery ? "text-nv-accent" : "text-nv-muted"} />
          </div>
          <input 
            type="text" 
            placeholder={t('chat.placeholder')} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-64 bg-[#1A1A1A] border border-nv-border rounded-full py-1.5 pl-9 pr-4 text-sm text-white outline-none focus:border-nv-accent focus:ring-1 focus:ring-nv-accent/30 transition-all font-body"
          />
        </div>

        {/* Notifications */}
        <button className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-nv-muted hover:text-white transition-colors relative">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-nv-accent rounded-full border border-[#080808]"></span>
        </button>

        {/* User avatar & Menu */}
        <div className="relative" ref={menuRef}>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full border border-nv-border hover:bg-white/5 cursor-pointer transition-colors"
          >
            <div className="w-7 h-7 rounded-full overflow-hidden bg-nv-accent/10 flex items-center justify-center text-nv-accent text-xs font-bold ring-1 ring-nv-border">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                user?.name?.charAt(0).toUpperCase() || 'U'
              )}
            </div>
            <ChevronDown size={14} className={cn("text-nv-muted transition-transform duration-200", isUserMenuOpen && "rotate-180")} />
          </motion.div>

          <AnimatePresence>
            {isUserMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute right-0 mt-2 w-64 glass-panel p-2 shadow-2xl z-50 overflow-hidden"
              >
                <div className="px-3 py-2 mb-2 border-b border-nv-border/50">
                  <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                  <p className="text-xs text-nv-muted truncate">{user?.email}</p>
                </div>
                
                <div className="space-y-1">
                  {/* Language Selector */}
                  <div className="relative">
                    <button 
                      onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-nv-muted hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                         <Languages size={16} /> <span>{t('nav.language')}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] uppercase font-bold text-nv-accent">{language}</span>
                        <ChevronDown size={12} className={cn("transition-transform", isLangMenuOpen && "rotate-180")} />
                      </div>
                    </button>
                    
                    <AnimatePresence>
                      {isLangMenuOpen && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-1 ml-4 space-y-1 border-l border-nv-border pl-2 overflow-hidden"
                        >
                          {languages.map((lang) => (
                            <button
                              key={lang.code}
                              onClick={() => {
                                setLanguage(lang.code);
                                setIsLangMenuOpen(false);
                              }}
                              className={cn(
                                "w-full text-left px-3 py-1.5 rounded-md text-xs transition-colors flex items-center justify-between",
                                language === lang.code ? "bg-nv-accent/10 text-nv-accent font-medium" : "text-nv-muted hover:text-white hover:bg-white/5"
                              )}
                            >
                              {lang.name}
                              {language === lang.code && <Check size={12} />}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <Link 
                    to="/settings" 
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-nv-muted hover:text-white hover:bg-white/5 transition-colors"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    <Settings size={16} /> <span>{t('nav.settings')}</span>
                  </Link>
                  
                  <div className="h-px bg-nv-border/50 my-1"></div>
                  
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut size={16} /> <span>{t('nav.logout')}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
};

export default TopBar;
