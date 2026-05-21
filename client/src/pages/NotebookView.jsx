import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, MoreHorizontal, Loader } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import AppShell from '../components/layout/AppShell';
import TopBar from '../components/layout/TopBar';
import SourcePanel from '../components/upload/SourcePanel';
import ChatPanel from '../components/ai/ChatPanel';
import NoteEditor from '../components/editor/NoteEditor';
import FlashcardDeck from '../components/study/FlashcardDeck';
import QuizView from '../components/study/QuizView';
import StudyGuide from '../components/study/StudyGuide';
import SummaryView from '../components/study/SummaryView';
import useNotebookStore from '../store/useNotebookStore';
import useAIStore from '../store/useAIStore';
import { BookOpen, BrainCircuit, GraduationCap, ClipboardList, Sparkles, LayoutList } from 'lucide-react';
import { cn } from '../lib/utils';

const NotebookView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { activeNotebook, setActiveNotebook, activeSources, isLoading, error } = useNotebookStore();
  const { 
    clearHistory, 
    generateFlashcards, 
    generateQuiz, 
    generateStudyGuide, 
    generateSummary,
    flashcards, 
    quiz, 
    studyGuide, 
    notebookSummary,
    isStudyLoading 
  } = useAIStore();

  const [activeTab, setActiveTab] = useState('notes'); // 'notes' or 'study'
  const [studyTool, setStudyTool] = useState(null); // 'flashcards', 'quiz', 'guide'

  useEffect(() => {
    if (id) {
      setActiveNotebook(id);
      clearHistory(); // Clear AI chat history when switching notebooks
    }
  }, [id, setActiveNotebook, clearHistory]);

  const TopBarActions = (
    <div className="flex items-center gap-2">
      <button className="text-nv-muted hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors">
        <Share2 size={18} />
      </button>
      <button className="text-nv-muted hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors">
        <MoreHorizontal size={18} />
      </button>
    </div>
  );

  const TopBarTitle = (
    <div className="flex items-center gap-3">
      <button 
        onClick={() => navigate(-1)}
        className="text-nv-muted hover:text-white p-1 rounded-md hover:bg-white/5 transition-colors mr-2 hidden sm:block"
      >
        <ArrowLeft size={18} />
      </button>
      <span className="text-2xl pt-1 drop-shadow-sm">{activeNotebook?.emoji || '📓'}</span>
      <span className="font-display font-semibold text-lg text-white">
        {activeNotebook?.title || 'Loading...'}
      </span>
    </div>
  );

  if (isLoading && !activeNotebook) {
    return (
      <AppShell>
        <div className="h-full flex items-center justify-center">
          <Loader className="animate-spin text-nv-accent" size={32} />
        </div>
      </AppShell>
    );
  }

  if (error || !activeNotebook) {
    return (
      <AppShell>
        <TopBar title={TopBarTitle} />
        <div className="h-full flex flex-col items-center justify-center text-nv-muted p-6 text-center">
          <h2 className="text-2xl text-white font-display mb-2">Notebook not found</h2>
          <p className="mb-6">{error || "This notebook might have been deleted or you don't have access."}</p>
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
          >
            <ArrowLeft size={16} /> Return to Dashboard
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <TopBar title={TopBarTitle} actions={TopBarActions} />
      
      {/* Three Panel Layout */}
      <div className="flex-1 flex overflow-hidden h-[calc(100vh-64px)]">
        
        {/* Left Panel: Sources */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="h-full"
        >
          <SourcePanel />
        </motion.div>

        {/* Middle Panel: Note Editor or Study Tools */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex-1 min-w-0 flex flex-col"
        >
          {/* Internal Tab Switcher */}
          <div className="flex items-center gap-1 p-1 bg-white/5 border-b border-nv-border shrink-0">
            <button 
              onClick={() => setActiveTab('notes')}
              className={cn(
                "flex items-center gap-2 px-4 py-1.5 text-xs font-medium rounded-md transition-all",
                activeTab === 'notes' ? "bg-nv-accent text-nv-bg" : "text-nv-muted hover:text-white hover:bg-white/5"
              )}
            >
              <BookOpen size={14} /> {t('nav.notes')}
            </button>
            <button 
              onClick={() => setActiveTab('study')}
              className={cn(
                "flex items-center gap-2 px-4 py-1.5 text-xs font-medium rounded-md transition-all",
                activeTab === 'study' ? "bg-nv-accent text-nv-bg" : "text-nv-muted hover:text-white hover:bg-white/5"
              )}
            >
              <GraduationCap size={14} /> {t('nav.study')}
            </button>
            <button 
              onClick={() => setActiveTab('summaries')}
              className={cn(
                "flex items-center gap-2 px-4 py-1.5 text-xs font-medium rounded-md transition-all",
                activeTab === 'summaries' ? "bg-nv-accent text-nv-bg" : "text-nv-muted hover:text-white hover:bg-white/5"
              )}
            >
              <LayoutList size={14} /> {t('nav.summaries')}
            </button>
          </div>

          <div className="flex-1 overflow-hidden relative">
            {activeTab === 'notes' ? (
              <NoteEditor />
            ) : activeTab === 'study' ? (
              <div className="h-full overflow-y-auto bg-nv-bg/50">
                {activeSources.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center p-8 max-w-md mx-auto text-center">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6">
                      <BookOpen size={32} className="opacity-20" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-white mb-2">{t('study.no_sources')}</h3>
                    <p className="text-nv-muted mb-8 leading-relaxed">
                      {t('study.upload_prompt')}
                    </p>
                    <button 
                      onClick={() => setActiveTab('notes')}
                      className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                    >
                      {t('nav.library')}
                    </button>
                  </div>
                ) : !studyTool ? (
                  <div className="h-full flex flex-col items-center justify-center p-8 max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                      {/* Flashcards Option */}
                      <button 
                        onClick={() => { setStudyTool('flashcards'); if (flashcards.length === 0) generateFlashcards(id); }}
                        className="glass-panel p-8 flex flex-col items-center text-center hover:border-nv-accent/50 group transition-all"
                      >
                        <div className="w-12 h-12 rounded-xl bg-nv-accent/20 text-nv-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <BrainCircuit size={24} />
                        </div>
                        <h3 className="text-white font-display font-semibold mb-2">{t('study.flashcards')}</h3>
                        <p className="text-xs text-nv-muted leading-relaxed">Flip through interactive cards to memorize key concepts.</p>
                      </button>

                      {/* Quiz Option */}
                      <button 
                        onClick={() => { setStudyTool('quiz'); if (quiz.length === 0) generateQuiz(id); }}
                        className="glass-panel p-8 flex flex-col items-center text-center hover:border-nv-accent/50 group transition-all"
                      >
                        <div className="w-12 h-12 rounded-xl bg-nv-violet/20 text-nv-violet flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <ClipboardList size={24} />
                        </div>
                        <h3 className="text-white font-display font-semibold mb-2">{t('study.quiz')}</h3>
                        <p className="text-xs text-nv-muted leading-relaxed">Test your knowledge with AI-generated multiple choice questions.</p>
                      </button>

                      {/* Study Guide Option */}
                      <button 
                        onClick={() => { setStudyTool('guide'); if (!studyGuide) generateStudyGuide(id); }}
                        className="glass-panel p-8 flex flex-col items-center text-center hover:border-nv-accent/50 group transition-all"
                      >
                        <div className="w-12 h-12 rounded-xl bg-green-500/20 text-green-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <Sparkles size={24} />
                        </div>
                        <h3 className="text-white font-display font-semibold mb-2">{t('study.guide')}</h3>
                        <p className="text-xs text-nv-muted leading-relaxed">Get a comprehensive reported summary of all your sources.</p>
                      </button>
                    </div>

                    <div className="mt-12 text-center">
                       <p className="text-sm text-nv-muted italic max-w-md mx-auto">
                        These tools are generated based on your uploaded sources in this notebook. The more context you provide, the better they get!
                       </p>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col">
                    <div className="sticky top-0 z-20 bg-[#080808]/80 backdrop-blur-md px-6 py-3 border-b border-nv-border flex items-center justify-between">
                      <button 
                        onClick={() => setStudyTool(null)}
                        className="text-xs font-medium text-nv-muted hover:text-white flex items-center gap-1 transition-colors"
                      >
                        <ArrowLeft size={14} /> {t('nav.library')}
                      </button>
                      <h4 className="text-sm font-display font-bold text-white capitalize">
                        {studyTool === 'guide' ? t('study.guide') : studyTool === 'flashcards' ? t('study.flashcards') : t('study.quiz')}
                      </h4>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto">
                      {isStudyLoading ? (
                        <div className="h-full flex flex-col items-center justify-center p-12">
                          <div className="w-10 h-10 border-4 border-nv-accent border-r-transparent rounded-full animate-spin mb-4" />
                          <p className="text-nv-muted animate-pulse">{t('study.generating')}</p>
                        </div>
                      ) : (
                        <>
                          {studyTool === 'flashcards' && (
                            <FlashcardDeck 
                              flashcards={flashcards} 
                              onGenerate={() => generateFlashcards(id)} 
                              isLoading={isStudyLoading}
                            />
                          )}
                          {studyTool === 'quiz' && (
                            <QuizView 
                              quiz={quiz} 
                              onGenerate={() => generateQuiz(id)} 
                              isLoading={isStudyLoading}
                            />
                          )}
                          {studyTool === 'guide' && (
                            <StudyGuide 
                              content={studyGuide} 
                              onGenerate={() => generateStudyGuide(id)} 
                              isLoading={isStudyLoading}
                            />
                          )}
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full overflow-y-auto bg-nv-bg/50">
                <SummaryView 
                  content={notebookSummary} 
                  onGenerate={() => generateSummary(id)} 
                  isLoading={isStudyLoading} 
                />
              </div>
            )}
          </div>
        </motion.div>

        {/* Right Panel: AI Chat */}
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="h-full hidden md:block" // Hidden on very small screens, usually requires a drawer pattern
        >
          <ChatPanel />
        </motion.div>

      </div>
    </AppShell>
  );
};

export default NotebookView;
