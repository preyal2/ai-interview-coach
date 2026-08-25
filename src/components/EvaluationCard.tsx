import React from 'react';
import { 
  Award, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  Cpu, 
  MessageSquare, 
  ChevronRight, 
  Share2, 
  FileText 
} from 'lucide-react';
import { EvaluationScore } from '../types/interview';

interface EvaluationCardProps {
  evaluation: EvaluationScore;
  onViewScorecard: () => void;
  onNewInterview: () => void;
}

export const EvaluationCard: React.FC<EvaluationCardProps> = ({
  evaluation,
  onViewScorecard,
  onNewInterview
}) => {
  const getGradeBadge = (grade: string) => {
    switch (grade) {
      case 'A+':
      case 'A':
        return 'badge-success';
      case 'B+':
      case 'B':
        return 'badge-primary';
      case 'C':
        return 'badge-warning';
      default:
        return 'badge-danger';
    }
  };

  const metricsList = [
    { label: 'Code Quality & Cleanliness', score: evaluation.metrics.codeQuality },
    { label: 'Algorithmic Efficiency', score: evaluation.metrics.algorithmicEfficiency },
    { label: 'Problem Breakdown & Logic', score: evaluation.metrics.problemUnderstanding },
    { label: 'Edge Cases & Robustness', score: evaluation.metrics.edgeCaseHandling },
    { label: 'Communication & Reasoning', score: evaluation.metrics.communicationClarity }
  ];

  return (
    <div className="glass-card" style={{ padding: '28px', border: '1px solid var(--border-color-hover)' }}>
      
      {/* Top Banner with Score */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        flexWrap: 'wrap', 
        gap: '16px',
        paddingBottom: '20px',
        borderBottom: '1px solid var(--border-color)',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ 
            width: '64px', 
            height: '64px', 
            borderRadius: '16px', 
            background: 'var(--accent-gradient)',
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center', 
            justifyContent: 'center',
            color: '#ffffff',
            fontWeight: 800,
            boxShadow: 'var(--accent-glow)'
          }}>
            <span style={{ fontSize: '20px', lineHeight: 1 }}>{evaluation.overallScore}</span>
            <span style={{ fontSize: '10px', opacity: 0.85 }}>/ 100</span>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 800 }}>AI Evaluation Assessment</h3>
              <span className={`badge ${getGradeBadge(evaluation.grade)}`} style={{ fontSize: '12px', padding: '2px 10px' }}>
                Grade {evaluation.grade}
              </span>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              {evaluation.interviewReadinessSummary}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={onViewScorecard}
            className="btn btn-primary"
            style={{ padding: '10px 18px', fontSize: '13px' }}
          >
            <Award size={16} /> View Full Scorecard
          </button>
          <button 
            onClick={onNewInterview}
            className="btn btn-secondary"
            style={{ padding: '10px 16px', fontSize: '13px' }}
          >
            New Session <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Grid: Metrics Bars & Complexity */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '24px' }}>
        
        {/* Metric Progress Bars */}
        <div className="glass-card" style={{ padding: '20px', background: 'var(--bg-tertiary)' }}>
          <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
            Core Competency Breakdown
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {metricsList.map(m => (
              <div key={m.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{m.label}</span>
                  <span style={{ fontWeight: 700, color: m.score >= 80 ? '#34d399' : m.score >= 65 ? '#fbbf24' : '#f87171' }}>
                    {m.score}%
                  </span>
                </div>
                <div className="progress-bar-bg">
                  <div 
                    className="progress-bar-fill" 
                    style={{ 
                      width: `${m.score}%`,
                      background: m.score >= 80 ? 'var(--success)' : m.score >= 65 ? 'var(--warning)' : 'var(--danger)'
                    }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Complexity & Key Strengths */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Complexity Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="glass-card" style={{ padding: '16px', background: 'var(--bg-tertiary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '12px', marginBottom: '4px' }}>
                <Clock size={14} /> Time Complexity
              </div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--accent-primary)' }}>
                {evaluation.timeComplexity}
              </div>
            </div>

            <div className="glass-card" style={{ padding: '16px', background: 'var(--bg-tertiary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '12px', marginBottom: '4px' }}>
                <Cpu size={14} /> Space Complexity
              </div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#38bdf8' }}>
                {evaluation.spaceComplexity}
              </div>
            </div>
          </div>

          {/* Strengths List */}
          <div className="glass-card" style={{ padding: '16px', background: 'var(--bg-tertiary)', flex: 1 }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#34d399', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
              <CheckCircle size={15} /> Key Strengths
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
              {evaluation.strengths.map((s, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <span style={{ color: '#34d399' }}>✓</span> {s}
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

      {/* Areas for Improvement & Feedback */}
      <div className="glass-card" style={{ padding: '20px', background: 'var(--bg-tertiary)' }}>
        <div style={{ fontSize: '13px', fontWeight: 700, color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
          <AlertTriangle size={15} /> Actionable Areas for Improvement
        </div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          {evaluation.areasForImprovement.map((a, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
              <span style={{ color: '#fbbf24' }}>•</span> {a}
            </li>
          ))}
        </ul>

        <div style={{ paddingTop: '14px', borderTop: '1px solid var(--border-color)' }}>
          <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
            Detailed Interviewer Comments:
          </h5>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
            {evaluation.detailedFeedback}
          </p>
        </div>
      </div>

    </div>
  );
};
