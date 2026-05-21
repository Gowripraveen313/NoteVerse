import { create } from 'zustand';
import axios from 'axios';

const useNotebookStore = create((set, get) => ({
  notebooks: [],
  activeNotebook: null,
  activeSources: [],
  activeNotes: [],
  searchQuery: '',
  isLoading: false,
  error: null,

  fetchNotebooks: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await axios.get('/api/notebooks');
      set({ notebooks: res.data, isLoading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || err.message, isLoading: false });
    }
  },

  setActiveNotebook: async (id) => {
    set({ isLoading: true, error: null });
    try {
      // Fetch full notebook details including sources & notes arrays
      const nbRes = await axios.get(`/api/notebooks/${id}`);
      set({ activeNotebook: nbRes.data });

      // Parallel fetch sources and notes
      const [srcRes, notesRes] = await Promise.all([
        axios.get(`/api/sources/${id}`),
        axios.get(`/api/notes/${id}`)
      ]);
      
      set({ 
        activeSources: srcRes.data,
        activeNotes: notesRes.data,
        isLoading: false 
      });
    } catch (err) {
      set({ error: err.response?.data?.message || err.message, isLoading: false });
    }
  },

  createNotebook: async (data) => {
    try {
      const res = await axios.post('/api/notebooks', data);
      set((state) => ({ notebooks: [res.data, ...state.notebooks] }));
      return res.data;
    } catch (err) {
      set({ error: err.response?.data?.message || err.message });
      throw err;
    }
  },

  // Note actions
  addNote: async (noteData) => {
    try {
      const res = await axios.post('/api/notes', noteData);
      set((state) => ({ activeNotes: [res.data, ...state.activeNotes] }));
      return res.data;
    } catch (err) {
      throw err;
    }
  },

  updateNote: async (id, updates) => {
    try {
      const res = await axios.put(`/api/notes/${id}`, updates);
      set((state) => ({
        activeNotes: state.activeNotes.map((n) => (n._id === id ? res.data : n)),
      }));
    } catch (err) {
      throw err;
    }
  },

  deleteNote: async (id) => {
    try {
      await axios.delete(`/api/notes/${id}`);
      set((state) => ({
        activeNotes: state.activeNotes.filter((n) => n._id !== id),
      }));
    } catch (err) {
      throw err;
    }
  },

  // Source actions
  addSource: (source) => {
    set((state) => ({ activeSources: [source, ...state.activeSources] }));
  },

  deleteSource: async (id) => {
    try {
      await axios.delete(`/api/sources/${id}`);
      set((state) => ({
        activeSources: state.activeSources.filter((s) => s._id !== id),
      }));
    } catch (err) {
      throw err;
    }
  },

  setSearchQuery: (query) => {
    set({ searchQuery: query });
  }
}));

export default useNotebookStore;
