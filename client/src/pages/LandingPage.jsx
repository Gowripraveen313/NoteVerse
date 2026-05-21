import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, BookOpen, Bot, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BentoCard from '../components/ui/BentoCard';
import { staggerContainer, fadeSlideUp } from '../lib/motion';

const featureGrid = [
  {
    title: 'Chat with Your Documents',
    description: 'Upload PDFs, Word docs, and text files. The AI reads them instantly and answers your specific questions.',
    icon: <Bot size={24} className="text-nv-accent" />,
    size: '2x1',
    glowColor: '#00D4FF'
  },
  {
    title: 'Smart Notes',
    description: 'A powerful Markdown editor that saves automatically and stays organized.',
    icon: <BookOpen size={24} className="text-nv-violet" />,
    size: '1x1'
  },
  {
    title: 'Instant Summaries',
    description: 'Generate high-level overviews of massive documents with a single click.',
    icon: <Sparkles size={24} className="text-yellow-400" />,
    size: '1x1'
  },
  {
    title: 'Private Workspace',
    description: 'Your notes and documents are securely isolated per notebook.',
    icon: <Lock size={24} className="text-nv-muted" />,
    size: '2x1'
  }
];

const LandingPage = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/auth');
  };

  return (
    <div className="min-h-screen bg-nv-bg flex flex-col items-center relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-nv-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-nv-violet/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 w-[30%] h-[30%] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Nav */}
      <nav className="w-full max-w-7xl px-6 py-6 flex items-center justify-between z-10 relative">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-nv-accent to-nv-violet flex items-center justify-center text-white font-display font-bold text-lg shadow-[0_0_20px_rgba(0,212,255,0.4)]">
            N
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white">NoteVerse</span>
        </div>
        
        <div className="flex items-center gap-4">
          <button onClick={handleStart} className="text-sm font-medium text-nv-muted hover:text-white transition-colors">
            Log in
          </button>
          <button 
            onClick={handleStart}
            className="text-sm font-medium bg-white text-black px-5 py-2.5 rounded-full hover:bg-gray-100 transition-colors shadow-lg shadow-white/10"
          >
            Sign up free
          </button>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-7xl px-6 flex flex-col items-center pt-24 pb-32 z-10 relative">
        
        {/* Hero Section */}
        <motion.div 
          className="text-center max-w-4xl mx-auto mb-24"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.div variants={fadeSlideUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-nv-border bg-[#1A1A1A]/50 backdrop-blur-sm mb-8">
            <Sparkles size={14} className="text-nv-accent" />
            <span className="text-xs font-medium text-nv-muted tracking-wide uppercase">Introducing Noteverse AI</span>
          </motion.div>
          
          <motion.h1 variants={fadeSlideUp} className="text-6xl md:text-8xl font-display font-bold text-white tracking-tighter leading-[1.1] mb-8">
            Think clearly.<br/>
            Learn <span className="text-gradient">faster.</span>
          </motion.h1>
          
          <motion.p variants={fadeSlideUp} className="text-xl text-nv-muted mb-12 max-w-2xl mx-auto leading-relaxed">
            NoteVerse is your AI-powered knowledge hub. Upload your study materials, research papers, and notes, and let your personal AI assistant help you connect the dots.
          </motion.p>
          
          <motion.div variants={fadeSlideUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={handleStart}
              className="group flex items-center gap-2 bg-gradient-to-r from-nv-accent to-nv-violet text-white font-medium text-lg px-8 py-4 rounded-2xl hover:opacity-90 transition-all shadow-[0_0_30px_rgba(0,212,255,0.3)] hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] w-full sm:w-auto justify-center"
            >
              Start for Free
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center gap-2 bg-[#1A1A1A] text-white hover:bg-[#222222] font-medium text-lg px-8 py-4 rounded-2xl transition-all border border-nv-border w-full sm:w-auto justify-center">
              View Demo
            </button>
          </motion.div>
        </motion.div>

        {/* Bento Grid Features */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
            {featureGrid.map((feature, i) => (
              <BentoCard 
                key={i} 
                size={feature.size} 
                glowColor={feature.glowColor}
                delay={i * 0.1}
                className="bg-[#111111]/80 backdrop-blur-xl border border-nv-border/50"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#1A1A1A] border border-nv-border flex items-center justify-center mb-6 shadow-inner">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-nv-muted leading-relaxed line-clamp-3 md:line-clamp-none">{feature.description}</p>
                
                {/* Decorative element for large cards */}
                {feature.size === '2x1' && (
                  <div className="absolute top-1/2 right-[-20%] w-[50%] h-[150%] bg-gradient-to-l from-nv-accent/5 to-transparent -translate-y-1/2 rounded-full blur-3xl pointer-events-none" />
                )}
              </BentoCard>
            ))}
          </div>
        </motion.div>
        
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-nv-border py-8 text-center text-sm text-nv-muted z-10 bg-[#080808]">
        © {new Date().getFullYear()} NoteVerse. A modern AI knowledge platform.
      </footer>
    </div>
  );
};

export default LandingPage;
