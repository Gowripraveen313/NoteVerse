import React, { useState, useEffect, useRef } from 'react';
import { SendHorizonal, Bot, User, Trash2, Sparkles, Loader } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import useAIStore from '../../store/useAIStore';
import useNotebookStore from '../../store/useNotebookStore';
import { cn } from '../../lib/utils';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';

// Streaming Text Component
const StreamingText = ({ content }) => {
  const [displayedContent, setDisplayedContent] = useState('');
  
  useEffect(() => {
    setDisplayedContent('');
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayedContent(content.slice(0, i));
      i++;
      if (i > content.length) {
        clearInterval(intervalId);
      }
    }, 10); // adjustable speed
    
    return () => clearInterval(intervalId);
  }, [content]);

  return (
    <div className="prose prose-invert prose-sm leading-relaxed max-w-none break-words">
      <ReactMarkdown>{displayedContent}</ReactMarkdown>
    </div>
  );
};

const ChatMessage = ({ msg }) => {
  const isAI = msg.role === 'AI';
  const { t } = useTranslation();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex gap-4 p-4 rounded-xl",
        isAI ? "bg-[#111111] border border-nv-border" : "bg-transparent flex-row-reverse"
      )}
    >
      <div className={cn(
        "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm",
        isAI ? "bg-gradient-to-br from-nv-accent to-nv-violet text-white" : "bg-[#1A1A1A] border border-nv-border text-nv-muted"
      )}>
        {isAI ? <Bot size={16} /> : <User size={16} />}
      </div>
      
      <div className={cn(
        "flex-1 overflow-hidden",
        !isAI && "text-right"
      )}>
        <p className="text-xs font-medium text-nv-muted mb-1">{isAI ? t('chat.ai_name') : t('chat.you')}</p>
        <div className="text-sm text-nv-text">
          {isAI && msg.id > Date.now() - 5000 ? ( 
             <StreamingText content={msg.content} />
          ) : (
            <div className="prose prose-invert prose-sm max-w-none break-words leading-relaxed">
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const SuggestionChips = ({ onClick }) => {
  const { suggestions, fetchSuggestions } = useAIStore();
  const { activeNotebook, activeSources } = useNotebookStore();

  useEffect(() => {
    // Only fetch suggestions if feature flag is enabled
    const isSuggestionsEnabled = import.meta.env.VITE_ENABLE_AI_SUGGESTIONS === 'true';
    
    if (isSuggestionsEnabled && activeNotebook && activeSources.length > 0 && suggestions.length === 0) {
      fetchSuggestions(activeNotebook._id);
    }
  }, [activeNotebook, activeSources.length, suggestions.length, fetchSuggestions]);

  // Hide component completely if flag is disabled or no suggestions
  if (import.meta.env.VITE_ENABLE_AI_SUGGESTIONS !== 'true' || suggestions.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 px-4 pb-4">
      {suggestions.map((s, i) => (
        <motion.button
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1 }}
          onClick={() => onClick(s)}
          className="bg-[#1A1A1A] hover:bg-white/10 border border-nv-border text-xs px-3 py-1.5 rounded-full text-nv-muted hover:text-white transition-colors flex items-center gap-1.5"
        >
          <Sparkles size={12} className="text-nv-accent" />
          <span className="truncate max-w-[200px]">{s}</span>
        </motion.button>
      ))}
    </div>
  );
};

const ChatPanel = () => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const { t } = useTranslation();
  
  const { activeNotebook, activeSources } = useNotebookStore();
  const { chatHistory, isTyping, error, sendMessage, clearHistory, summarizeSources } = useAIStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isTyping]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || !activeNotebook) return;
    
    sendMessage(activeNotebook._id, input);
    setInput('');
  };

  const handleSuggestionClick = (query) => {
    sendMessage(activeNotebook._id, query);
  };

  return (
    <div className="h-full flex flex-col bg-[#0A0A0A] border-l border-nv-border w-[350px] lg:w-[400px] shrink-0 relative">
      <div className="p-4 border-b border-nv-border flex items-center justify-between bg-[#080808]/80 backdrop-blur-md z-10">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-nv-accent animate-pulse shadow-[0_0_8px_rgba(0,212,255,0.8)]" />
          <h2 className="font-semibold text-white">{t('chat.title')}</h2>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => summarizeSources(activeNotebook._id)}
            disabled={activeSources.length === 0 || isTyping}
            className="text-xs text-nv-accent hover:text-white px-2 py-1 rounded-md bg-nv-accent/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('chat.summarize')}
          </button>
          <button 
            onClick={clearHistory}
            className="text-nv-muted hover:text-red-400 p-1.5 rounded-md hover:bg-white/5 transition-colors"
            title={t('chat.clear')}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 scrollbar-hide">
        {chatHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4 opacity-50 mt-10">
            <Bot size={48} className="mb-4 text-nv-accent" />
            <h3 className="text-lg font-medium text-white mb-2">{t('chat.help_title')}</h3>
            <p className="text-sm text-nv-muted">{t('chat.help_desc')}</p>
          </div>
        ) : (
          <AnimatePresence>
            {chatHistory.map((msg) => (
              <ChatMessage key={msg.id} msg={msg} />
            ))}
            
            {isTyping && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-4 p-4 rounded-xl bg-[#111111] border border-nv-border w-3/4"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-nv-accent to-nv-violet flex items-center justify-center text-white shrink-0">
                  <Bot size={16} />
                </div>
                <div className="flex items-center gap-1.5 h-8">
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-nv-accent" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} />
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-nv-accent" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-nv-accent" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                </div>
              </motion.div>
            )}

            {error && (
              <div className="text-xs text-red-400 bg-red-400/10 p-3 rounded-lg border border-red-400/20">
                {error}
              </div>
            )}
          </AnimatePresence>
        )}
        {(chatHistory.length === 0 || chatHistory.length === 2) && activeSources.length > 0 && (
          <SuggestionChips onClick={handleSuggestionClick} />
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="w-full bg-nv-bg p-4 border-t border-nv-border shrink-0">
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isTyping || activeSources.length === 0}
            placeholder={activeSources.length === 0 ? t('chat.placeholder_no_sources') : t('chat.placeholder')}
            className="w-full bg-[#1A1A1A] border border-nv-border rounded-xl py-3.5 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-nv-accent transition-colors disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping || activeSources.length === 0}
            className="absolute right-2.5 top-2.5 w-9 h-9 flex items-center justify-center rounded-lg bg-nv-accent text-black hover:bg-white transition-colors disabled:opacity-30 disabled:hover:bg-nv-accent"
          >
            <SendHorizonal size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatPanel;
