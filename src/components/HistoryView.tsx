import React from 'react';
import { 
  History, 
  Calendar, 
  Clock, 
  Award, 
  Trash2, 
  ChevronRight, 
  Play, 
  Sparkles 
} from 'lucide-react';
import { InterviewSessionRecord } from '../types/interview';

interface HistoryViewProps {
  sessions: InterviewSessionRecord[];
  onSelectSession: (session: InterviewSessionRecord) => void;
  onClearHistory: () => void;
  onStartNew: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  sessions,
  onSelectSession,
  onClearHistory,
  onStartNew
}) => {
  const getGradeBadge = (grade: string) => {
    switch (grade) {
      case 'A+':
      case 'A': return 'badge-success';
      case 'B+':
      case 'B': return 'badge-primary';
      case 'C': return 'badge-warning';
      default: return 'badge-danger';
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '16px 24px 60px' }}>
      
      {/* Top Title Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '28px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <History size={28} className="gradient-text" /> Interview Practice History
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            Review past mock interview sessions, code submissions, and performance feedback.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          {sessions.length > 0 && (
            <button 
              onClick={() => {
                if (window.confirm('Are you sure you want to clear your entire interview history?')) {
                  onClearHistory();
                }
              }}
              className="btn btn-ghost"
              style={{ fontSize: '13px', color: 'var(--danger)' }}
            >
              <Trash2 size={16} /> Clear History
            </button>
          )}

          <button 
            onClick={onStartNew}
            className="btn btn-primary"
            style={{ fontSize: '13px' }}
          >
            <Play size={16} /> New Interview
          </button>
        </div>
      </div>

      {/* Empty State */}
      {sessions.length === 0 ? (
        <div className="glass-card" style={{ padding: '60px 20px', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'var(--bg-tertiary)', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
            <Sparkles size={32} />
          </div>
          <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>No Practice Sessions Yet</h3>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 24px' }}>
            Start a mock interview session to test your coding and problem-solving skills with AI.
          </p>
          <button onClick={onStartNew} className="btn btn-primary">
            Start Your First Interview
          </button>
        </div>
      ) : (
        /* Sessions List */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {sessions.map((session) => (
            <div 
              key={session.id}
              onClick={() => onSelectSession(session)}
              className="glass-card glass-card-interactive"
              style={{ 
                padding: '20px 24px', 
                cursor: 'pointer',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ 
                  width: '52px', 
                  height: '52px', 
                  borderRadius: '12px', 
                  background: 'var(--accent-gradient)',
                  color: '#ffffff',
                  display: 'flex', 
                  flexDirection: 'column',
                  alignItems: 'center', 
                  justifyContent: 'center',
                  fontWeight: 800
                }}>
                  <span style={{ fontSize: '18px', lineHeight: 1 }}>{session.evaluation.grade}</span>
                  <span style={{ fontSize: '9px', opacity: 0.9 }}>{session.evaluation.overallScore}%</span>
                </div>

                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>
                    {session.question.title}
                  </h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <span className="badge badge-primary" style={{ fontSize: '11px' }}>
                      {session.question.track.toUpperCase()}
                    </span>
                    <span className="badge badge-warning" style={{ fontSize: '11px' }}>
                      {session.question.difficulty}
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={12} /> {new Date(session.timestamp).toLocaleDateString()}
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={12} /> {Math.round(session.durationSeconds / 60)} mins
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className={`badge ${getGradeBadge(session.evaluation.grade)}`}>
                  {session.evaluation.interviewReadinessSummary.split('.')[0]}
                </span>
                <ChevronRight size={18} color="var(--text-muted)" />
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
