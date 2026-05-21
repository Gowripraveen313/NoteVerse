import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Plus, BookOpen, Clock, FileText, Bot, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import BentoCard from '../components/ui/BentoCard';
import TopBar from '../components/layout/TopBar';
import AppShell from '../components/layout/AppShell';
import CreateNotebookModal from '../components/notebook/CreateNotebookModal';
import useNotebookStore from '../store/useNotebookStore';
import { formatDate } from '../lib/utils';
import { staggerContainer, bentoCardVariants } from '../lib/motion';

const NotebookGrid = ({ notebooks, navigate }) => {
  const { t } = useTranslation();
  
  return (
    <motion.div 
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      {notebooks.map((nb, i) => (
        <BentoCard 
          key={nb._id} 
          glowColor={nb.color} 
          onClick={() => navigate(`/notebook/${nb._id}`)}
          className="h-44"
        >
          {/* Top color bar */}
          <div 
            className="absolute top-0 left-0 w-full h-1.5" 
            style={{ backgroundColor: nb.color }}
          />
          
          <div className="flex flex-col h-full">
            <div className="text-2xl mb-3 drop-shadow-lg flex items-center justify-between">
              <span>{nb.emoji}</span>
            </div>

            <div className="flex-1">
              <h3 className="font-display font-semibold text-lg text-white mb-1 truncate">{nb.title}</h3>
              {nb.description && <p className="text-xs text-nv-muted line-clamp-2">{nb.description}</p>}
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-between text-xs text-nv-muted pt-4 border-t border-nv-border/50">
            <div className="flex items-center gap-1.5">
              <Clock size={12} />
              <span>{formatDate(nb.lastOpenedAt)}</span>
            </div>
            
            <div className="flex gap-3">
              <span className="flex items-center gap-1" title={t('dashboard.sources_count', { count: nb.sources?.length || 0 })}>
                <FileText size={12} /> {nb.sources?.length || 0}
              </span>
              <span className="flex items-center gap-1" title={t('dashboard.notes_count', { count: nb.notes?.length || 0 })}>
                <BookOpen size={12} /> {nb.notes?.length || 0}
              </span>
            </div>
          </div>
        </BentoCard>
      ))}
    </motion.div>
  );
};

const Dashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { notebooks, fetchNotebooks, isLoading, searchQuery } = useNotebookStore();
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    fetchNotebooks();
  }, [fetchNotebooks]);

  const filteredNotebooks = notebooks.filter(nb => 
    nb.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    nb.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Actions for TopBar
  const TopBarActions = (
    <button 
      onClick={() => setIsModalOpen(true)}
      className="bg-nv-accent text-black font-medium text-sm px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white transition-colors shadow-[0_0_15px_rgba(0,212,255,0.4)]"
    >
      <Plus size={16} /> <span className="hidden sm:inline">{t('dashboard.new_notebook')}</span>
    </button>
  );

  return (
    <AppShell>
      <TopBar title={t('dashboard.workspace')} actions={TopBarActions} />
      
      <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
        {/* Quick Stats Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
        >
          <BentoCard size="1x1" className="p-5 flex flex-row items-center gap-4 bg-[#111111]/40 border-dashed">
            <div className="w-12 h-12 rounded-xl bg-nv-accent/10 flex items-center justify-center text-nv-accent">
              <BookOpen size={24} />
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-white">{notebooks.length}</div>
              <div className="text-sm text-nv-muted">{t('dashboard.notebooks')}</div>
            </div>
          </BentoCard>
          
          <BentoCard size="1x1" className="p-5 flex flex-row items-center gap-4 bg-[#111111]/40 border-dashed">
            <div className="w-12 h-12 rounded-xl bg-nv-violet/10 flex items-center justify-center text-nv-violet">
              <Bot size={24} />
            </div>
            <div>
              <div className="text-sm font-medium text-white">{t('dashboard.ai_ready')}</div>
              <div className="text-xs text-nv-muted">Gemini 1.5 Flash</div>
            </div>
          </BentoCard>
          
          {/* Welcome/Tip card takes 2 cols on lg */}
          <BentoCard size="2x1" className="p-5 hidden lg:flex flex-row items-center gap-4 bg-gradient-to-r from-nv-surface to-[#1A1A1A]">
             <div className="flex-1">
                <h3 className="text-white font-medium mb-1">{t('dashboard.welcome_title')}</h3>
                <p className="text-sm text-nv-muted">{t('dashboard.welcome_desc')}</p>
             </div>
          </BentoCard>
        </motion.div>
 
        {/* Notebooks Grid */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-display font-semibold text-white">
            {searchQuery ? t('dashboard.search_results', { query: searchQuery }) : t('dashboard.recent_notebooks')}
          </h2>
          {filteredNotebooks.length > 0 && (
            <div className="text-sm text-nv-muted">
              {t('dashboard.showing_items', { count: filteredNotebooks.length })}
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader className="animate-spin text-nv-accent" size={32} />
          </div>
        ) : filteredNotebooks.length > 0 ? (
          <NotebookGrid notebooks={filteredNotebooks} navigate={navigate} />
        ) : (
          <motion.div 
            variants={bentoCardVariants}
            initial="initial"
            animate="animate"
            className="glass-panel p-12 flex flex-col items-center justify-center text-center border-dashed border-2 relative overflow-hidden"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-nv-accent/5 rounded-full blur-3xl" />
            
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 relative z-10">
              <BookOpen size={32} className="text-nv-muted" />
            </div>
            <h3 className="text-2xl font-display font-semibold text-white mb-2 relative z-10">{t('dashboard.empty_title')}</h3>
            <p className="text-nv-muted max-w-md mx-auto mb-8 relative z-10">
              {t('dashboard.empty_desc')}
            </p>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-white text-black px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:bg-gray-200 transition-colors relative z-10 shadow-lg shadow-white/10"
            >
              <Plus size={18} /> {t('dashboard.create_first')}
            </button>
          </motion.div>
        )}
      </div>

      <CreateNotebookModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </AppShell>
  );
};

export default Dashboard;
