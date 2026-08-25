import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, 
  Award, 
  Copy, 
  Check, 
  Printer, 
  Share2, 
  Sparkles, 
  CheckCircle, 
  Clock, 
  Calendar 
} from 'lucide-react';
import { InterviewSessionRecord } from '../types/interview';

interface ScorecardModalProps {
  session: InterviewSessionRecord;
  onClose: () => void;
}

export const ScorecardModal: React.FC<ScorecardModalProps> = ({ session, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    if (session.evaluation.overallScore >= 75) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore confetti errors in test environments
      }
    }
  }, [session]);

  const handleCopyMarkdown = () => {
    const md = `# 🏆 InterviewAI Candidate Readiness Scorecard

- **Candidate**: Anonymous Practice Session
- **Date**: ${new Date(session.timestamp).toLocaleDateString()}
- **Track**: ${session.question.track.toUpperCase()}
- **Problem**: ${session.question.title} (${session.question.difficulty})
- **Language**: ${session.language.toUpperCase()}
- **Duration**: ${Math.round(session.durationSeconds / 60)} minutes

---

### 📊 Overall Performance
- **Score**: ${session.evaluation.overallScore}/100
- **Grade**: ${session.evaluation.grade}
- **Verdict**: ${session.evaluation.interviewReadinessSummary}

### 📈 Core Metrics
- Code Quality: ${session.evaluation.metrics.codeQuality}%
- Algorithmic Efficiency: ${session.evaluation.metrics.algorithmicEfficiency}%
- Problem Understanding: ${session.evaluation.metrics.problemUnderstanding}%
- Edge Cases: ${session.evaluation.metrics.edgeCaseHandling}%
- Communication: ${session.evaluation.metrics.communicationClarity}%

### ⏱️ Complexity
- **Time Complexity**: ${session.evaluation.timeComplexity}
- **Space Complexity**: ${session.evaluation.spaceComplexity}

---
*Evaluated with InterviewAI Pro*
`;

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '780px',
          padding: '36px',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid rgba(99, 102, 241, 0.4)',
          boxShadow: 'var(--shadow-lg), 0 0 40px rgba(99, 102, 241, 0.25)',
          background: 'var(--bg-card)'
        }}
      >
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
          <div>
            <div className="badge badge-primary" style={{ marginBottom: '8px' }}>
              <Sparkles size={12} /> Official Assessment Report
            </div>
            <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Interview Readiness Scorecard</h2>
            <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: 'var(--text-muted)', marginTop: '6px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Calendar size={14} /> {new Date(session.timestamp).toLocaleDateString()}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Clock size={14} /> {Math.round(session.durationSeconds / 60)} Mins Duration
              </span>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="btn btn-ghost"
            style={{ padding: '8px', borderRadius: 'var(--radius-full)' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Big Grade & Verdict Box */}
        <div 
          style={{
            padding: '24px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.1) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '28px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '20px',
              background: 'var(--accent-gradient)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: 'var(--accent-glow)'
            }}>
              <span style={{ fontSize: '32px', fontWeight: 900, lineHeight: 1 }}>{session.evaluation.grade}</span>
              <span style={{ fontSize: '11px', opacity: 0.9 }}>{session.evaluation.overallScore}/100</span>
            </div>

            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px' }}>
                {session.question.title}
              </h3>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                <span className="badge badge-primary">{session.question.track.toUpperCase()}</span>
                <span className="badge badge-warning">{session.question.difficulty}</span>
                <span className="badge badge-info">{session.language.toUpperCase()}</span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                {session.evaluation.interviewReadinessSummary}
              </p>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <h4 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '14px' }}>
          Performance Metrics
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '28px' }}>
          {Object.entries(session.evaluation.metrics).map(([key, val]) => (
            <div key={key} className="glass-card" style={{ padding: '14px', background: 'var(--bg-tertiary)' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'capitalize', marginBottom: '4px' }}>
                {key.replace(/([A-Z])/g, ' $1')}
              </div>
              <div style={{ fontSize: '20px', fontWeight: 800, color: val >= 80 ? '#34d399' : val >= 65 ? '#fbbf24' : '#f87171' }}>
                {val}%
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Comments */}
        <div style={{ marginBottom: '28px' }}>
          <h4 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '10px' }}>
            Interviewer Feedback & Recommendations
          </h4>
          <div className="glass-card" style={{ padding: '16px', background: 'var(--bg-tertiary)', fontSize: '13px', lineHeight: 1.6, color: 'var(--text-secondary)', whiteSpace: 'pre-line' }}>
            {session.evaluation.detailedFeedback}
          </div>
        </div>

        {/* Bottom Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={handleCopyMarkdown}
              className="btn btn-secondary"
              style={{ fontSize: '13px', padding: '8px 14px' }}
            >
              {copied ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
              <span>{copied ? 'Copied Markdown' : 'Copy as Markdown'}</span>
            </button>

            <button 
              onClick={handlePrint}
              className="btn btn-secondary"
              style={{ fontSize: '13px', padding: '8px 14px' }}
            >
              <Printer size={16} />
              <span>Print / Save PDF</span>
            </button>
          </div>

          <button 
            onClick={onClose}
            className="btn btn-primary"
            style={{ fontSize: '13px', padding: '8px 20px' }}
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
