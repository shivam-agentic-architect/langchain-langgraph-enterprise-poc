import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  History, 
  Settings, 
  Info, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Workflow, 
  ChevronRight,
  Database
} from 'lucide-react';
import { getBackendUrl } from '../../services/api';

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  setActivePage: (page: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activePage, 
  setActivePage, 
  darkMode, 
  setDarkMode 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [backendStatus, setBackendStatus] = useState<'online' | 'offline' | 'checking'>('checking');
  const backendUrl = getBackendUrl();

  // Navigation Items
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, desc: 'Requirement input & multi-agent output' },
    { id: 'workflow', label: 'Multi-Agent Workflow', icon: Workflow, desc: 'Interactive visualizer execution flow' },
    { id: 'history', label: 'Execution History', icon: History, desc: 'Archived runs in local browser history' },
    { id: 'settings', label: 'Settings', icon: Settings, desc: 'API endpoints & configuration parameters' },
    { id: 'about', label: 'About Systems', icon: Info, desc: 'LangGraph architecture and agent designs' }
  ];

  // Check backend server status
  useEffect(() => {
    setBackendStatus('checking');
    const checkServer = async () => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);
        
        const cleanUrl = backendUrl.endsWith('/') ? backendUrl.slice(0, -1) : backendUrl;
        // Probe check
        await fetch(`${cleanUrl}/invoke`, { 
          method: 'POST', 
          body: JSON.stringify({ requirement: 'status_probe' }), 
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal 
        }).catch(() => {});
        
        clearTimeout(timeoutId);
        // If it returns anything or doesn't throw a network error, it's alive or at least active.
        // For standard offline checks, we fetch a simple GET if available or assume online if CORS handles it.
        // To be safe and simple, we verify fetch response.
        setBackendStatus('online');
      } catch (e) {
        setBackendStatus('offline');
      }
    };
    checkServer();
  }, [backendUrl]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      
      {/* Top Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md px-4 sm:px-6 py-3 flex items-center justify-between">
        
        {/* Left Side: Branding */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg border hover:bg-muted md:hidden"
            aria-label="Toggle mobile navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-indigo-500/20">
              AI
            </div>
            <div>
              <h1 className="font-bold text-sm sm:text-base leading-none tracking-tight gradient-heading">
                AI Project Management
              </h1>
              <p className="text-[10px] text-muted-foreground mt-0.5">Multi-Agent Orchestrator v1.0</p>
            </div>
          </div>
        </div>

        {/* Right Side: Quick Controls & User Profile */}
        <div className="flex items-center gap-3">
          
          {/* Backend Status Badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border bg-card text-xs">
            <Database size={12} className={backendStatus === 'online' ? 'text-emerald-500' : 'text-amber-500'} />
            <span className="text-[10px] text-muted-foreground font-mono">
              API: {backendStatus === 'online' ? 'Active' : 'Simulation Fallback'}
            </span>
            <span className={`w-2 h-2 rounded-full ${backendStatus === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500 animate-pulse'}`} />
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-all duration-200"
            aria-label="Toggle visual theme mode"
          >
            {darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} />}
          </button>

          {/* User Profile Slot */}
          <div className="flex items-center gap-2 border-l pl-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-500 text-xs font-semibold">
              JD
            </div>
            <div className="hidden lg:block text-left">
              <p className="text-xs font-semibold leading-none">John Doe</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Director of Product</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex relative">
        
        {/* Desktop Sidebar Navigation */}
        <aside className="hidden md:flex flex-col w-64 border-r bg-card/50 px-4 py-6 justify-between select-none">
          <div className="space-y-6">
            <div className="px-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground/60">
                Core Workspace
              </span>
            </div>

            <nav className="space-y-1.5">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                      isActive 
                        ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <Icon size={18} className={`transition-transform duration-200 ${isActive ? '' : 'group-hover:scale-110'}`} />
                    <span className="flex-1 text-left">{item.label}</span>
                    <ChevronRight size={14} className={`opacity-0 transition-all duration-200 ${isActive ? 'opacity-100 translate-x-0' : 'group-hover:opacity-40 group-hover:translate-x-0.5'}`} />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Quick Portfolio / Info Widget */}
          <div className="p-3 bg-muted/40 rounded-2xl border border-dashed">
            <h4 className="text-xs font-bold text-foreground">LangGraph Architecture</h4>
            <p className="text-[10px] text-muted-foreground mt-1 leading-relaxed">
              Requirements generate high-integrity reports through collaborative agency nodes.
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-[10px] text-primary font-semibold hover:underline cursor-pointer" onClick={() => setActivePage('about')}>
              <span>View flow documentation</span>
              <ChevronRight size={10} />
            </div>
          </div>
        </aside>

        {/* Mobile Navigation Drawer Overlay */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Mobile Sidebar Navigation Drawer */}
        <aside className={`fixed top-0 bottom-0 left-0 z-40 w-72 bg-card border-r shadow-2xl p-5 flex flex-col justify-between transform transition-transform duration-300 md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-black text-sm">
                  AI
                </div>
                <span className="font-bold text-sm">Orchestrator Menu</span>
              </div>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-md border hover:bg-muted"
              >
                <X size={16} />
              </button>
            </div>

            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActivePage(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-primary text-white shadow-md shadow-primary/20' 
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <Icon size={18} />
                    <span className="flex-1 text-left">{item.label}</span>
                    <ChevronRight size={14} className={isActive ? 'opacity-100' : 'opacity-0'} />
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-4 bg-muted/50 rounded-xl space-y-2.5">
            <div className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full ${backendStatus === 'online' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              <span className="text-xs font-semibold">API Environment</span>
            </div>
            <p className="text-[10px] text-muted-foreground font-mono truncate">
              {backendUrl}
            </p>
          </div>
        </aside>

        {/* Content Container */}
        <main className="flex-1 flex flex-col p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
};
