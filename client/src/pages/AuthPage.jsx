import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, ArrowRight, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import { fadeSlideUp, bentoCardVariants, staggerContainer } from '../lib/motion';
import { cn } from '../lib/utils';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();
  const { login, register, isLoading, error, clearError } = useAuthStore();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) clearError();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        await login({ email: formData.email, password: formData.password });
      } else {
        await register(formData);
      }
      navigate('/dashboard');
    } catch (err) {
      // Error handled in store
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    clearError();
    setFormData({ name: '', email: '', password: '' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 lg:p-8 relative">
      <motion.div 
        className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center z-10"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Left: Branding/Visual */}
        <motion.div variants={fadeSlideUp} className="hidden lg:flex flex-col gap-6 pr-8 border-r border-nv-border">
          <motion.div 
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-nv-accent to-nv-violet flex items-center justify-center text-white font-display font-bold text-3xl shadow-[0_0_30px_rgba(0,212,255,0.3)] mb-4"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
          >
            N
          </motion.div>
          <h1 className="text-5xl font-display font-bold tracking-tight text-white leading-tight">
            Knowledge meets <br/>
            <span className="text-gradient">intelligence.</span>
          </h1>
          <p className="text-nv-muted text-lg max-w-md mt-2 leading-relaxed">
            Upload your documents, take brilliant notes, and interact with a personal AI assistant that understands your entire workspace.
          </p>
          
          <div className="grid grid-cols-2 gap-4 mt-8">
            <motion.div variants={bentoCardVariants} className="glass-panel p-4 flex flex-col gap-2">
              <div className="w-8 h-8 rounded-full bg-nv-accent/20 flex items-center justify-center text-nv-accent">
                <User size={16} />
              </div>
              <span className="font-medium text-sm">Personal AI</span>
              <span className="text-xs text-nv-muted">Understands your context</span>
            </motion.div>
            <motion.div variants={bentoCardVariants} className="glass-panel p-4 flex flex-col gap-2">
              <div className="w-8 h-8 rounded-full bg-nv-violet/20 flex items-center justify-center text-nv-violet">
                <Lock size={16} />
              </div>
              <span className="font-medium text-sm">Secure Vault</span>
              <span className="text-xs text-nv-muted">Your data, private</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Right: Auth Form */}
        <motion.div variants={fadeSlideUp} className="w-full max-w-md mx-auto">
          <div className="glass-panel p-8 md:p-10 relative overflow-hidden">
            {/* Ambient glow behind form */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-nv-accent to-nv-violet opacity-50"></div>
            
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
                {isLogin ? 'Welcome back' : 'Create an account'}
              </h2>
              <p className="text-sm text-nv-muted">
                {isLogin ? 'Enter your details to access your workspace.' : 'Join NoteVerse to supercharge your notes.'}
              </p>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm mb-6 flex items-center gap-2"
              >
                <div className="w-1 h-full bg-red-500 rounded-full"></div>
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <AnimatePresence mode="popLayout">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, y: -20, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -20, height: 0 }}
                    className="flex flex-col gap-1.5"
                  >
                    <label className="text-sm font-medium text-nv-muted ml-1">Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-nv-muted">
                        <User size={18} />
                      </div>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required={!isLogin}
                        className="w-full bg-[#1A1A1A] border border-nv-border rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-nv-accent focus:ring-1 focus:ring-nv-accent transition-all placeholder-nv-muted/50"
                        placeholder="John Doe"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-nv-muted ml-1">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-nv-muted">
                    <Mail size={18} />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#1A1A1A] border border-nv-border rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-nv-accent focus:ring-1 focus:ring-nv-accent transition-all placeholder-nv-muted/50"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-medium text-nv-muted">Password</label>
                  {isLogin && <button type="button" className="text-xs text-nv-accent hover:text-white transition-colors">Forgot?</button>}
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-nv-muted">
                    <Lock size={18} />
                  </div>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#1A1A1A] border border-nv-border rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-nv-accent focus:ring-1 focus:ring-nv-accent transition-all placeholder-nv-muted/50"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: isLoading ? 1 : 1.02 }}
                whileTap={{ scale: isLoading ? 1 : 0.98 }}
                className={cn(
                  "mt-4 w-full py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all relative overflow-hidden group",
                  isLoading 
                    ? "bg-[#1A1A1A] text-nv-muted cursor-not-allowed border border-nv-border" 
                    : "bg-white text-black hover:bg-gray-100"
                )}
              >
                {!isLoading && (
                  <div className="absolute inset-0 bg-gradient-to-r from-nv-accent/20 to-nv-violet/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                )}
                
                {isLoading ? (
                  <Loader size={18} className="animate-spin" />
                ) : (
                  <>
                    <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm text-nv-muted">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button 
                  onClick={toggleMode}
                  className="text-nv-accent hover:text-white font-medium transition-colors cursor-pointer"
                >
                  {isLogin ? 'Sign up' : 'Log in'}
                </button>
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
