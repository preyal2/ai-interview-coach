import React from 'react';
import { 
  Code2, 
  Layout, 
  Server, 
  Network, 
  Users, 
  Play, 
  Sparkles, 
  CheckCircle, 
  TrendingUp, 
  Zap, 
  Clock 
} from 'lucide-react';
import { INTERVIEW_TRACKS, TrackInfo } from '../data/tracks';
import { DifficultyLevel, TrackId } from '../types/interview';

interface TrackSelectorProps {
  selectedDifficulty: DifficultyLevel;
  onSelectDifficulty: (diff: DifficultyLevel) => void;
  onStartInterview: (trackId: TrackId, difficulty: DifficultyLevel) => void;
  analytics: {
    totalSessions: number;
    averageScore: number;
    bestScore: number;
    recentGrade: string;
  };
}

export const TrackSelector: React.FC<TrackSelectorProps> = ({
  selectedDifficulty,
  onSelectDifficulty,
  onStartInterview,
  analytics
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Binary': return <Code2 size={24} />;
      case 'Layout': return <Layout size={24} />;
      case 'Server': return <Server size={24} />;
      case 'Network': return <Network size={24} />;
      case 'Users': return <Users size={24} />;
      default: return <Sparkles size={24} />;
    }
  };

  const difficulties: DifficultyLevel[] = ['Junior', 'Mid-Level', 'Senior'];

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '16px 24px 60px' }}>
      
      {/* Hero Banner */}
      <div 
        className="glass-card" 
        style={{ 
          padding: '40px', 
          marginBottom: '32px', 
          position: 'relative', 
          overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(17, 23, 38, 0.9) 0%, rgba(30, 27, 75, 0.75) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.25)'
        }}
      >
        <div style={{ maxWidth: '800px', zIndex: 1, position: 'relative' }}>
          <div className="badge badge-primary" style={{ marginBottom: '16px', padding: '6px 14px' }}>
            <Sparkles size={14} /> AI-Powered Technical Interview Platform
          </div>
          <h2 style={{ fontSize: '36px', lineHeight: 1.2, marginBottom: '16px', fontWeight: 800 }}>
            Master Your Next <span className="gradient-text">FAANG & Tech Interview</span> with AI
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: 1.6 }}>
            Practice realistic coding, architecture, and behavioral mock interviews with live code execution, real-time speech interaction, and granular AI feedback scorecards.
          </p>

          {/* Quick Metrics */}
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ padding: '8px', borderRadius: '8px', background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8' }}>
                <CheckCircle size={18} />
              </div>
              <div>
                <div style={{ fontSize: '18px', fontWeight: 700 }}>{analytics.totalSessions}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Interviews Practiced</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ padding: '8px', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.15)', color: '#34d399' }}>
                <TrendingUp size={18} />
              </div>
              <div>
                <div style={{ fontSize: '18px', fontWeight: 700 }}>{analytics.averageScore}%</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Average Score</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ padding: '8px', borderRadius: '8px', background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}>
                <Zap size={18} />
              </div>
              <div>
                <div style={{ fontSize: '18px', fontWeight: 700 }}>{analytics.bestScore}% ({analytics.recentGrade})</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Top Score</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Difficulty Level Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h3 style={{ fontSize: '22px', fontWeight: 700 }}>Select an Interview Domain</h3>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Choose a track and target seniority level to begin your timed mock session.</p>
        </div>

        {/* Difficulty Segmented Control */}
        <div style={{ 
          display: 'flex', 
          background: 'var(--bg-tertiary)', 
          padding: '4px', 
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border-color)' 
        }}>
          {difficulties.map(diff => (
            <button
              key={diff}
              onClick={() => onSelectDifficulty(diff)}
              className="btn"
              style={{
                padding: '6px 16px',
                fontSize: '13px',
                borderRadius: '6px',
                background: selectedDifficulty === diff ? 'var(--accent-primary)' : 'transparent',
                color: selectedDifficulty === diff ? '#ffffff' : 'var(--text-secondary)',
                boxShadow: selectedDifficulty === diff ? 'var(--accent-glow)' : 'none'
              }}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Tracks Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', 
        gap: '20px' 
      }}>
        {INTERVIEW_TRACKS.map((track: TrackInfo) => (
          <div 
            key={track.id} 
            className="glass-card glass-card-interactive"
            style={{ 
              padding: '24px', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'space-between',
              position: 'relative'
            }}
          >
            <div>
              {/* Header Icon & Title */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px', 
                  background: track.gradient, 
                  color: '#ffffff',
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: `0 4px 16px ${track.color}40`
                }}>
                  {getIcon(track.iconName)}
                </div>
                <span className="badge badge-primary">
                  <Clock size={12} /> 20–35 Mins
                </span>
              </div>

              <h4 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>{track.title}</h4>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
                {track.shortDesc}
              </p>

              {/* Topics Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                {track.topics.map(t => (
                  <span 
                    key={t} 
                    style={{ 
                      fontSize: '11px', 
                      padding: '3px 8px', 
                      background: 'var(--bg-tertiary)', 
                      borderRadius: '4px',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <button 
              onClick={() => onStartInterview(track.id, selectedDifficulty)}
              className="btn btn-primary"
              style={{ width: '100%', padding: '12px', fontSize: '14px' }}
            >
              <Play size={16} /> Start {selectedDifficulty} Mock Session
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};
