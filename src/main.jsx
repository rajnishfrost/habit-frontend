import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import './index.css';
import App from './App.jsx';
import { envUrl } from './config/envUrl';
import { startTracking } from './lib/track';

// Keep the browser's install prompt so Settings > Add to Home Screen can show it.
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window.__installPrompt = e;
});

// Page visits for Lackoff analytics (lackoff.com/admin).
startTracking({ app: 'myhabits', getToken: () => localStorage.getItem('token') || '' });

const LOGIN_URL = envUrl('https://lackoff.com/login?platform=myhabits');

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    window.location.href = LOGIN_URL;
    return null;
  }

  return children;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <AuthProvider>
        <ThemeProvider>
          <ProtectedRoute>
            <App />
          </ProtectedRoute>
        </ThemeProvider>
      </AuthProvider>
    </HelmetProvider>
  </StrictMode>
);
