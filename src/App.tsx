import React, { useState, useEffect } from 'react';
import { 
  DifficultyLevel, 
  InterviewQuestion, 
  InterviewSessionRecord, 
  TrackId, 
  UserSettings 
} from './types/interview';
import { storageService } from './services/storageService';
import { GeminiService } from './services/geminiService';
import { Navbar } from './components/Navbar';
import { TrackSelector } from './components/TrackSelector';
import { InterviewSession } from './components/InterviewSession';
import { HistoryView } from './components/HistoryView';
import { ScorecardModal } from './components/ScorecardModal';
import { SettingsModal } from './components/SettingsModal';

export const App: React.FC = () => {
  const [settings, setSettings] = useState<UserSettings>(() => storageService.getSettings());
  const [currentView, setCurrentView] = useState<'home' | 'session' | 'history'>('home');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>('Mid-Level');
  const [activeQuestion, setActiveQuestion] = useState<InterviewQuestion | null>(null);
  const [isLoadingQuestion, setIsLoadingQuestion] = useState<boolean>(false);
  
  const [sessions, setSessions] = useState<InterviewSessionRecord[]>(() => storageService.getSessions());
  const [modalScorecardSession, setModalScorecardSession] = useState<InterviewSessionRecord | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme || 'dark');
  }, [settings.theme]);

  const handleUpdateSettings = (newSettings: UserSettings) => {
    setSettings(newSettings);
    storageService.saveSettings(newSettings);
  };

  const handleStartInterview = async (trackId: TrackId, difficulty: DifficultyLevel) => {
    setIsLoadingQuestion(true);
    try {
      const question = await GeminiService.getQuestion(trackId, difficulty, settings.geminiApiKey, settings.geminiModel);
      setActiveQuestion(question);
      setCurrentView('session');
    } catch (e) {
      console.error('Failed to load question', e);
    } finally {
      setIsLoadingQuestion(false);
    }
  };

  const handleFinishSession = (record: InterviewSessionRecord) => {
    storageService.saveSession(record);
    setSessions(storageService.getSessions());
  };

  const handleClearHistory = () => {
    storageService.clearSessions();
    setSessions([]);
  };

  const analytics = storageService.getAnalytics();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="aurora-bg" />

      {/* Navbar */}
      <Navbar
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenHistory={() => setCurrentView('history')}
        onGoHome={() => setCurrentView('home')}
        currentView={currentView}
        completedCount={sessions.length}
      />

      {/* Main Content Area */}
      <main style={{ flex: 1 }}>
        {isLoadingQuestion && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
            <div style={{ 
              width: '56px', 
              height: '56px', 
              borderRadius: '50%', 
              border: '4px solid var(--bg-tertiary)', 
              borderTopColor: 'var(--accent-primary)', 
              animation: 'spin 0.8s linear infinite',
              marginBottom: '20px'
            }} />
            <h3 style={{ fontSize: '18px', fontWeight: 700 }}>Preparing Interview Workspace...</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Configuring real-world problem scenario & test cases.</p>
          </div>
        )}

        {!isLoadingQuestion && currentView === 'home' && (
          <TrackSelector
            selectedDifficulty={selectedDifficulty}
            onSelectDifficulty={setSelectedDifficulty}
            onStartInterview={handleStartInterview}
            analytics={analytics}
          />
        )}

        {!isLoadingQuestion && currentView === 'session' && activeQuestion && (
          <InterviewSession
            question={activeQuestion}
            settings={settings}
            onFinishSession={handleFinishSession}
            onExit={() => setCurrentView('home')}
            onViewScorecard={(record) => setModalScorecardSession(record)}
          />
        )}

        {!isLoadingQuestion && currentView === 'history' && (
          <HistoryView
            sessions={sessions}
            onSelectSession={(record) => setModalScorecardSession(record)}
            onClearHistory={handleClearHistory}
            onStartNew={() => setCurrentView('home')}
          />
        )}
      </main>

      {/* Scorecard Modal */}
      {modalScorecardSession && (
        <ScorecardModal
          session={modalScorecardSession}
          onClose={() => setModalScorecardSession(null)}
        />
      )}

      {/* Settings Modal */}
      {isSettingsOpen && (
        <SettingsModal
          settings={settings}
          onSave={handleUpdateSettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}

      {/* Footer */}
      <footer style={{ 
        padding: '24px 20px', 
        borderTop: '1px solid var(--border-color)', 
        textAlign: 'center', 
        fontSize: '13px', 
        color: 'var(--text-muted)' 
      }}>
        <div>
          InterviewAI Pro • Built for Engineering Excellence • Open Source on{' '}
          <a 
            href="https://github.com/preyal2/ai-interview-coach" 
            target="_blank" 
            rel="noreferrer" 
            style={{ color: 'var(--accent-primary)', textDecoration: 'none', fontWeight: 600 }}
          >
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
};
