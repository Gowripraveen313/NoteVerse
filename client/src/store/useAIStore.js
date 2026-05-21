import { create } from 'zustand';
import axios from 'axios';
import useAuthStore from './useAuthStore';

const useAIStore = create((set, get) => ({
  chatHistory: [],
  isTyping: false,
  error: null,
  suggestions: [],
  flashcards: [],
  quiz: [],
  studyGuide: '',
  notebookSummary: '',
  isStudyLoading: false,

  sendMessage: async (notebookId, text) => {
    const { language } = useAuthStore.getState();
    const userMessage = { role: 'USER', content: text, id: Date.now() };
    set((state) => ({ 
      chatHistory: [...state.chatHistory, userMessage],
      isTyping: true,
      error: null
    }));

    try {
      const res = await axios.post('/api/ai/chat', {
        notebookId,
        message: text,
        language,
        history: get().chatHistory.slice(0, -1)
      });

      const aiMessage = { role: 'AI', content: res.data.reply, id: Date.now() + 1 };
      
      set((state) => ({
        chatHistory: [...state.chatHistory, aiMessage],
        isTyping: false
      }));
    } catch (err) {
      set({ 
        error: err.response?.data?.message || err.message,
        isTyping: false
      });
    }
  },

  fetchSuggestions: async (notebookId) => {
    const { language } = useAuthStore.getState();
    try {
      const res = await axios.post('/api/ai/suggest-questions', { notebookId, language });
      set({ suggestions: res.data.questions });
    } catch (err) {
      console.error('Failed to fetch suggestions', err);
    }
  },

  summarizeSources: async (notebookId) => {
    const { language } = useAuthStore.getState();
    set({ isTyping: true, error: null });
    try {
      const res = await axios.post('/api/ai/summarize', { notebookId, language });
      const aiMessage = { role: 'AI', content: `**Summary of Notebook Sources:**\n\n${res.data.summary}`, id: Date.now() };
      
      set((state) => ({
        chatHistory: [...state.chatHistory, aiMessage],
        isTyping: false
      }));
    } catch (err) {
      set({ error: err.response?.data?.message || err.message, isTyping: false });
    }
  },

  generateFlashcards: async (notebookId) => {
    const { language } = useAuthStore.getState();
    set({ isStudyLoading: true, error: null });
    try {
      const res = await axios.post('/api/ai/flashcards', { notebookId, language });
      set({ flashcards: res.data.flashcards, isStudyLoading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || err.message, isStudyLoading: false });
    }
  },

  generateQuiz: async (notebookId) => {
    const { language } = useAuthStore.getState();
    set({ isStudyLoading: true, error: null });
    try {
      const res = await axios.post('/api/ai/quiz', { notebookId, language });
      set({ quiz: res.data.quiz, isStudyLoading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || err.message, isStudyLoading: false });
    }
  },

  generateStudyGuide: async (notebookId) => {
    const { language } = useAuthStore.getState();
    set({ isStudyLoading: true, error: null });
    try {
      const res = await axios.post('/api/ai/study-guide', { notebookId, language });
      set({ studyGuide: res.data.studyGuide, isStudyLoading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || err.message, isStudyLoading: false });
    }
  },

  generateSummary: async (notebookId) => {
    const { language } = useAuthStore.getState();
    set({ isStudyLoading: true, error: null });
    try {
      const res = await axios.post('/api/ai/summarize', { notebookId, language });
      set({ notebookSummary: res.data.summary, isStudyLoading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || err.message, isStudyLoading: false });
    }
  },

  clearHistory: () => set({ 
    chatHistory: [], 
    error: null, 
    flashcards: [], 
    quiz: [], 
    studyGuide: '', 
    notebookSummary: '',
    suggestions: [] 
  })
}));

export default useAIStore;
