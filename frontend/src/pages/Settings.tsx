import React, { useState, useEffect } from 'react';
import { 
  Save, 
  Server, 
  RefreshCw, 
  Sliders, 
  Moon, 
  Sun, 
  FileDown, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

interface SettingsProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export const Settings: React.FC<SettingsProps> = ({ darkMode, setDarkMode }) => {
  const [backendUrl, setBackendUrl] = useState('http://localhost:8000');
  const [allowFallback, setAllowFallback] = useState(true);
  const [exportFormat, setExportFormat] = useState<'markdown' | 'pdf' | 'both'>('both');
  const [savedStatus, setSavedStatus] = useState(false);

  // Load initial settings
  useEffect(() => {
    const saved = localStorage.getItem('ai_agent_settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.backendUrl) setBackendUrl(parsed.backendUrl);
        if (parsed.allowFallback !== undefined) setAllowFallback(parsed.allowFallback);
        if (parsed.exportFormat) setExportFormat(parsed.exportFormat);
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const config = {
      backendUrl,
      allowFallback,
      exportFormat,
    };
    localStorage.setItem('ai_agent_settings', JSON.stringify(config));
    setSavedStatus(true);
    setTimeout(() => setSavedStatus(false), 2500);
  };

  const resetToDefaults = () => {
    if (window.confirm("Reset settings back to factory system defaults?")) {
      setBackendUrl('http://localhost:8000');
      setAllowFallback(true);
      setExportFormat('both');
      
      const config = {
        backendUrl: 'http://localhost:8000',
        allowFallback: true,
        exportFormat: 'both'
      };
      localStorage.setItem('ai_agent_settings', JSON.stringify(config));
      setSavedStatus(true);
      setTimeout(() => setSavedStatus(false), 2500);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Configuration Settings</h2>
          <p className="text-sm text-muted-foreground">Adjust system integration parameters, simulations, exports, and theme setups.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Form options */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Card 1: API Endpoint Configurations */}
          <div className="rounded-2xl border bg-card p-5 sm:p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 border-b pb-3">
              <Server size={18} className="text-indigo-500" />
              <h3 className="font-semibold text-sm">Agent API Connection</h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground" htmlFor="backend-url">
                  LangGraph Backend API URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    id="backend-url"
                    value={backendUrl}
                    onChange={(e) => setBackendUrl(e.target.value)}
                    placeholder="http://localhost:8000"
                    required
                    className="flex-1 px-3.5 py-2.5 rounded-xl border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-mono"
                  />
                </div>
                <p className="text-[10px] text-muted-foreground leading-normal mt-1">
                  Base server port endpoint used by Axios to invoke the orchestration logic. Defaults to localhost 8000.
                </p>
              </div>

              {/* Offline Demo Simulation Toggle */}
              <div className="flex items-start justify-between gap-4 p-3.5 rounded-xl bg-muted/40 border border-dashed mt-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Sparkles size={14} className="text-purple-500" />
                    <span className="text-xs font-bold">Offline Simulation Fallback</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground leading-normal max-w-md">
                    If enabled, the application will run a beautiful simulated progression if the Python FastAPI backend is down. Perfect for quick portfolio presentations.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAllowFallback(!allowFallback)}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    allowFallback ? 'bg-primary' : 'bg-muted-foreground/30'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      allowFallback ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: Export Customizations */}
          <div className="rounded-2xl border bg-card p-5 sm:p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 border-b pb-3">
              <FileDown size={18} className="text-indigo-500" />
              <h3 className="font-semibold text-sm">Default Export Options</h3>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-semibold text-muted-foreground">
                Document Export Target Preference
              </label>
              
              <div className="grid grid-cols-3 gap-3">
                {(['markdown', 'pdf', 'both'] as const).map((format) => (
                  <button
                    key={format}
                    type="button"
                    onClick={() => setExportFormat(format)}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 text-xs font-semibold transition-all ${
                      exportFormat === format 
                        ? 'border-primary bg-primary/5 text-primary' 
                        : 'bg-card hover:bg-muted text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <span className="capitalize">{format}</span>
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground leading-normal mt-1">
                Configure default downloads. PDF formats will export fully compiled stylesheet templates ready for printing.
              </p>
            </div>
          </div>

          {/* Card 3: Theme Selector */}
          <div className="rounded-2xl border bg-card p-5 sm:p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 border-b pb-3">
              <Sun size={18} className="text-indigo-500" />
              <h3 className="font-semibold text-sm">Theme Settings</h3>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-semibold text-muted-foreground">
                Select Visual Mode Theme
              </label>
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDarkMode(false)}
                  className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all ${
                    !darkMode 
                      ? 'border-primary bg-primary/5 text-primary' 
                      : 'bg-card hover:bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Sun size={14} />
                  <span>Light Mode</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDarkMode(true)}
                  className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all ${
                    darkMode 
                      ? 'border-primary bg-primary/5 text-primary' 
                      : 'bg-card hover:bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Moon size={14} />
                  <span>Dark Mode</span>
                </button>
              </div>
            </div>
          </div>

          {/* Save / Reset Actions */}
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={resetToDefaults}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground rounded-lg transition-all"
            >
              <RefreshCw size={12} />
              <span>Reset Defaults</span>
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/95 text-primary-foreground text-sm font-semibold rounded-xl shadow-md shadow-primary/20 hover:shadow-primary/30 transition-all duration-200"
            >
              <Save size={16} />
              <span>Save Configurations</span>
            </button>
          </div>
        </div>

        {/* Right 1 Col: Quick Tips and System Info */}
        <div className="space-y-6">
          <div className="rounded-2xl border bg-muted/30 p-5 space-y-4">
            <h3 className="font-semibold text-xs text-foreground uppercase tracking-wider flex items-center gap-1.5">
              <Sliders size={13} className="text-indigo-500" />
              <span>System Parameters</span>
            </h3>
            
            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between py-1 border-b">
                <span className="text-muted-foreground">Framework</span>
                <span className="font-mono text-[11px] font-semibold">React 18.3</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-muted-foreground">Build System</span>
                <span className="font-mono text-[11px] font-semibold">Vite 5</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-muted-foreground">Style Library</span>
                <span className="font-mono text-[11px] font-semibold">Tailwind v3</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-muted-foreground">Orchestration</span>
                <span className="font-mono text-[11px] font-semibold">LangGraph API</span>
              </div>
              <div className="flex justify-between py-1 border-b text-indigo-500 font-bold">
                <span className="text-muted-foreground">Theme Current</span>
                <span className="capitalize">{darkMode ? 'Dark Slate' : 'Default Light'}</span>
              </div>
            </div>
          </div>

          {savedStatus && (
            <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center gap-2.5 animate-pulse">
              <CheckCircle2 size={18} />
              <span className="text-xs font-semibold">Settings successfully updated!</span>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};
