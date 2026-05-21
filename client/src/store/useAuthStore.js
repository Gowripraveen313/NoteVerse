import { create } from 'zustand';
import axios from 'axios';
import i18n from '../i18n';

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
  language: localStorage.getItem('nv-language') || 'en',

  setLanguage: (lang) => {
    i18n.changeLanguage(lang);
    set({ language: lang });
    localStorage.setItem('nv-language', lang);
  },

  login: async (credentials) => {
    set({ isLoading: true, error: null });
    try {
      const res = await axios.post('/api/auth/login', credentials);
      // We don't store token in state because it's in httpOnly cookie
      set({ user: res.data, isAuthenticated: true, isLoading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || err.message, isLoading: false });
      throw err;
    }
  },

  register: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const res = await axios.post('/api/auth/register', userData);
      set({ user: res.data, isAuthenticated: true, isLoading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || err.message, isLoading: false });
      throw err;
    }
  },

  logout: async () => {
    try {
      await axios.post('/api/auth/logout');
      set({ user: null, isAuthenticated: false });
    } catch (err) {
      console.error(err);
    }
  },

  checkAuth: async () => {
    try {
      const res = await axios.get('/api/auth/me');
      set({ user: res.data, isAuthenticated: true, isLoading: false });
    } catch (err) {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  clearError: () => set({ error: null })
}));

export default useAuthStore;
