import React from 'react';
import { Bot, Moon, Sun, Settings, History, Sparkles, Flame } from 'lucide-react';
import { UserSettings } from '../types/interview';

interface NavbarProps {
  settings: UserSettings;
  onUpdateSettings: (newSettings: UserSettings) => void;
  onOpenSettings: () => void;
  onOpenHistory: () => void;
  onGoHome: () => void;
  currentView: 'home' | 'session' | 'history';
  completedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  onUpdateSettings,
  onOpenSettings,
  onOpenHistory,
  onGoHome,
  currentView,
  completedCount
}) => {
  const toggleTheme = () => {
    const nextTheme = settings.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    onUpdateSettings({ ...settings, theme: nextTheme });
  };

  return (
    <header className="glass-card" style={{ margin: '16px auto', maxWidth: '1400px', padding: '12px 24px', borderRadius: 'var(--radius-lg)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Logo & Brand */}
        <div 
          onClick={onGoHome}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
        >
          <div style={{ 
            width: '42px', 
            height: '42px', 
            borderRadius: '12px', 
            background: 'var(--accent-gradient)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            boxShadow: 'var(--accent-glow)'
          }}>
            <Bot size={24} color="#ffffff" />
          </div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '6px' }}>
              Interview<span className="gradient-text">AI</span>
              <span className="badge badge-primary" style={{ fontSize: '10px', padding: '2px 8px' }}>PRO</span>
            </h1>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>AI Mock Interview & Coding Coach</p>
          </div>
        </div>

        {/* Navigation & Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
          {/* Practice Streak / Count */}
          <div className="badge badge-warning" style={{ padding: '6px 12px', fontSize: '13px' }}>
            <Flame size={16} />
            <span>{completedCount} Completed</span>
          </div>

          {/* History Button */}
          <button 
            onClick={onOpenHistory}
            className={`btn ${currentView === 'history' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 14px', fontSize: '13px' }}
          >
            <History size={16} />
            <span>History</span>
          </button>

          {/* Settings Modal Button */}
          <button 
            onClick={onOpenSettings}
            className="btn btn-secondary"
            style={{ padding: '8px 14px', fontSize: '13px' }}
            title="Configure AI API Key & Voice"
          >
            <Settings size={16} />
            <span>Settings</span>
          </button>

          {/* Theme Switcher */}
          <button 
            onClick={toggleTheme}
            className="btn btn-ghost"
            style={{ padding: '8px', borderRadius: 'var(--radius-full)' }}
            title={`Switch to ${settings.theme === 'dark' ? 'Light' : 'Dark'} mode`}
          >
            {settings.theme === 'dark' ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} color="#6366f1" />}
          </button>
        </div>

      </div>
    </header>
  );
};
