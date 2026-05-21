import axios from 'axios';
import useAuthStore from '../store/useAuthStore';

// In Vite, proxy is set up in vite.config.js, so we just use the relative path API
// However, adding a base URL is good practice if missing proxy.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check if error is due to unauthorized access (e.g., token expired)
    if (error.response?.status === 401) {
      // Avoid infinite loop if logout route fails for some reason
      if (!error.config.url.includes('/auth/logout') && !error.config.url.includes('/auth/me')) {
        useAuthStore.getState().logout();
        window.location.href = '/auth'; // Hard redirect to auth
      }
    }
    return Promise.reject(error);
  }
);

export default api;
