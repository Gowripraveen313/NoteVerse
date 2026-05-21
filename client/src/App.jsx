import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './store/useAuthStore';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import NotebookView from './pages/NotebookView';
import LandingPage from './pages/LandingPage';
import SettingsPage from './pages/SettingsPage';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading, checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return <div className="flex h-screen items-center justify-center"><div className="animate-spin w-8 h-8 border-t-2 border-nv-accent rounded-full"></div></div>;
  }

  return isAuthenticated ? children : <Navigate to="/auth" />;
};

function App() {
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    // Initial auth check on app load
    checkAuth();
  }, [checkAuth]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/notebook/:id" element={
          <ProtectedRoute>
            <NotebookView />
          </ProtectedRoute>
        } />
        
        <Route path="/settings" element={
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
