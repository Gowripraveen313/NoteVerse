import React from 'react';
import AppShell from '../components/layout/AppShell';
import TopBar from '../components/layout/TopBar';
import useAuthStore from '../store/useAuthStore';
import { User, Key, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

const SettingsPage = () => {
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
  };

  return (
    <AppShell>
      <TopBar title="Settings" />
      
      <div className="max-w-4xl mx-auto w-full p-6 md:p-10">
        <div className="mb-10">
          <h1 className="text-3xl font-display font-semibold text-white mb-2">Account Settings</h1>
          <p className="text-nv-muted">Manage your profile, API keys, and workspace preferences.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left Navigation/Tabs (simplified) */}
          <div className="flex flex-col gap-2">
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/10 text-white font-medium text-left">
              <User size={18} /> Profile
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-nv-muted hover:text-white font-medium text-left transition-colors">
              <Key size={18} /> AI Configuration
            </button>
          </div>

          {/* Main Content Area */}
          <div className="md:col-span-2 flex flex-col gap-8">
            
            {/* Profile Section */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-6 md:p-8"
            >
              <h2 className="text-xl font-display font-semibold text-white mb-6 border-b border-nv-border pb-4">Profile Information</h2>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 rounded-full border-2 border-nv-border overflow-hidden bg-[#1A1A1A]">
                  <img src={user?.avatar} alt={user?.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white">{user?.name}</h3>
                  <p className="text-nv-muted">{user?.email}</p>
                  <p className="text-xs text-nv-accent mt-1 uppercase tracking-wide font-semibold mt-2 bg-nv-accent/10 inline-block px-2 py-1 rounded-md">
                    {user?.plan} Plan
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-8">
                <button 
                  onClick={handleLogout}
                  className="px-5 py-2.5 rounded-xl font-medium border border-nv-border text-nv-muted hover:text-white hover:bg-white/5 transition-colors"
                >
                  Log out
                </button>
                <button className="px-6 py-2.5 rounded-xl font-medium bg-white text-black hover:bg-gray-200 transition-colors">
                  Save Changes
                </button>
              </div>
            </motion.section>

             {/* Danger Zone */}
             <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="border border-red-500/30 bg-red-500/5 rounded-bento p-6 md:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 shrink-0">
                  <ShieldAlert size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-display font-semibold text-red-400 mb-2">Danger Zone</h2>
                  <p className="text-sm text-nv-muted mb-6">Irreversibly delete your account and all associated notebooks, sources, and notes.</p>
                  
                  <button className="px-5 py-2.5 rounded-xl font-medium bg-red-500 text-white hover:bg-red-600 transition-colors inline-block w-auto">
                    Delete Account
                  </button>
                </div>
              </div>
            </motion.section>

          </div>
        </div>
      </div>
    </AppShell>
  );
};

export default SettingsPage;
