import { InterviewSessionRecord, UserSettings } from '../types/interview';

const SETTINGS_KEY = 'interview_ai_settings';
const SESSIONS_KEY = 'interview_ai_sessions';

const DEFAULT_SETTINGS: UserSettings = {
  geminiApiKey: '',
  geminiModel: 'gemini-3.8-flash',
  preferredLanguage: 'python',
  voiceEnabled: true,
  autoReadQuestion: false,
  theme: 'dark',
  difficulty: 'Mid-Level'
};

export const storageService = {
  getSettings(): UserSettings {
    try {
      const data = localStorage.getItem(SETTINGS_KEY);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  saveSettings(settings: UserSettings): void {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings to localStorage', e);
    }
  },

  getSessions(): InterviewSessionRecord[] {
    try {
      const data = localStorage.getItem(SESSIONS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveSession(session: InterviewSessionRecord): void {
    try {
      const existing = this.getSessions();
      const updated = [session, ...existing];
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save session to localStorage', e);
    }
  },

  clearSessions(): void {
    try {
      localStorage.removeItem(SESSIONS_KEY);
    } catch (e) {
      console.error('Failed to clear sessions', e);
    }
  },

  getAnalytics() {
    const sessions = this.getSessions();
    const totalSessions = sessions.length;
    if (totalSessions === 0) {
      return {
        totalSessions: 0,
        averageScore: 0,
        bestScore: 0,
        trackCounts: {} as Record<string, number>,
        recentGrade: 'N/A'
      };
    }

    const scores = sessions.map(s => s.evaluation.overallScore);
    const averageScore = Math.round(scores.reduce((a, b) => a + b, 0) / totalSessions);
    const bestScore = Math.max(...scores);
    const trackCounts: Record<string, number> = {};

    sessions.forEach(s => {
      trackCounts[s.question.track] = (trackCounts[s.question.track] || 0) + 1;
    });

    return {
      totalSessions,
      averageScore,
      bestScore,
      trackCounts,
      recentGrade: sessions[0].evaluation.grade
    };
  }
};
