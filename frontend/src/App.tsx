import { useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout } from './components/Layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { History } from './pages/History';
import { Settings } from './pages/Settings';
import { About } from './pages/About';
import type { HistoryItem } from './types/workflow';

// Instantiate react-query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 min
    },
  },
});

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(true); // Default to Dark Mode first!
  const [loadedHistoryItem, setLoadedHistoryItem] = useState<HistoryItem | null>(null);

  // Load dark mode preferences from settings
  useEffect(() => {
    const savedSettings = localStorage.getItem('ai_agent_settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        if (parsed.theme) {
          setDarkMode(parsed.theme === 'dark');
          return;
        }
      } catch (e) {}
    }
    
    // System preference fallback
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(systemPrefersDark);
  }, []);

  // Update HTML elements class lists on state changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Keep settings in sync
    const savedSettings = localStorage.getItem('ai_agent_settings');
    let currentSettings = {};
    if (savedSettings) {
      try { currentSettings = JSON.parse(savedSettings); } catch (e) {}
    }
    localStorage.setItem('ai_agent_settings', JSON.stringify({
      ...currentSettings,
      theme: darkMode ? 'dark' : 'light'
    }));
  }, [darkMode]);

  // Load a historic orchestration run directly to Dashboard workspace
  const handleLoadRun = (item: HistoryItem) => {
    setLoadedHistoryItem(item);
    setActivePage('dashboard');
  };

  const handleClearLoadedHistory = () => {
    setLoadedHistoryItem(null);
  };

  // Render components dynamically matching activePage routing
  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
      case 'workflow': // Both map to workspace since Dashboard incorporates full live flow visualizers
        return (
          <Dashboard 
            loadedHistoryItem={loadedHistoryItem} 
            onClearLoadedHistory={handleClearLoadedHistory} 
          />
        );
      case 'history':
        return <History onLoadRun={handleLoadRun} />;
      case 'settings':
        return <Settings darkMode={darkMode} setDarkMode={setDarkMode} />;
      case 'about':
        return <About />;
      default:
        return (
          <Dashboard 
            loadedHistoryItem={loadedHistoryItem} 
            onClearLoadedHistory={handleClearLoadedHistory} 
          />
        );
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <Layout 
        activePage={activePage} 
        setActivePage={setActivePage} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode}
      >
        {renderPage()}
      </Layout>
    </QueryClientProvider>
  );
}

export default App;
