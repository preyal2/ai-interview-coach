import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Volume2, 
  VolumeX, 
  Mic, 
  MicOff, 
  Lightbulb, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeft, 
  Sparkles, 
  FileEdit 
} from 'lucide-react';
import { 
  InterviewQuestion, 
  InterviewSessionRecord, 
  ProgrammingLanguage, 
  UserSettings, 
  EvaluationScore 
} from '../types/interview';
import { CodeEditor } from './CodeEditor';
import { EvaluationCard } from './EvaluationCard';
import { SpeechService } from '../services/speechService';
import { GeminiService } from '../services/geminiService';

interface InterviewSessionProps {
  question: InterviewQuestion;
  settings: UserSettings;
  onFinishSession: (record: InterviewSessionRecord) => void;
  onExit: () => void;
  onViewScorecard: (record: InterviewSessionRecord) => void;
}

export const InterviewSession: React.FC<InterviewSessionProps> = ({
  question,
  settings,
  onFinishSession,
  onExit,
  onViewScorecard
}) => {
  const [language, setLanguage] = useState<ProgrammingLanguage>(settings.preferredLanguage || 'python');
  const [code, setCode] = useState<string>(question.starterCode[language] || question.starterCode['python']);
  const [notes, setNotes] = useState<string>('');
  
  // Timer State
  const initialSeconds = question.timeLimitMinutes * 60;
  const [timeLeft, setTimeLeft] = useState<number>(initialSeconds);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);

  // Audio / Speech State
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);

  // Hints
  const [revealedHints, setRevealedHints] = useState<number[]>([]);

  // Submission & Evaluation State
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [evaluationResult, setEvaluationResult] = useState<EvaluationScore | null>(null);
  const [completedRecord, setCompletedRecord] = useState<InterviewSessionRecord | null>(null);

  // Language Change Sync
  useEffect(() => {
    setCode(question.starterCode[language] || '');
  }, [language, question]);

  // Timer Tick
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timeLeft > 0 && !evaluationResult) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft, evaluationResult]);

  // Auto Read question if setting enabled
  useEffect(() => {
    if (settings.autoReadQuestion && settings.voiceEnabled) {
      handleToggleSpeech();
    }
    return () => {
      SpeechService.stopSpeaking();
      SpeechService.stopListening();
    };
  }, []);

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      SpeechService.stopSpeaking();
      setIsSpeaking(false);
    } else {
      const narration = `${question.title}. ${question.description}`;
      SpeechService.speak(narration, () => setIsSpeaking(false));
      setIsSpeaking(true);
    }
  };

  const handleToggleListening = () => {
    if (isListening) {
      SpeechService.stopListening();
      setIsListening(false);
    } else {
      const started = SpeechService.startListening((transcript) => {
        setNotes(prev => (prev ? prev + ' ' + transcript : transcript));
      });
      if (started) setIsListening(true);
    }
  };

  const handleRevealHint = (idx: number) => {
    if (!revealedHints.includes(idx)) {
      setRevealedHints([...revealedHints, idx]);
    }
  };

  const handleSubmitEvaluation = async () => {
    setIsEvaluating(true);
    SpeechService.stopSpeaking();
    SpeechService.stopListening();
    setIsSpeaking(false);
    setIsListening(false);

    const timeSpentSeconds = initialSeconds - timeLeft;

    try {
      const evaluation = await GeminiService.evaluateSubmission(
        question,
        code,
        language,
        notes,
        timeSpentSeconds,
        settings.geminiApiKey,
        settings.geminiModel
      );

      setEvaluationResult(evaluation);

      const record: InterviewSessionRecord = {
        id: `session-${Date.now()}`,
        timestamp: Date.now(),
        question,
        language,
        candidateCode: code,
        candidateNotes: notes,
        durationSeconds: timeSpentSeconds,
        evaluation
      };

      setCompletedRecord(record);
      onFinishSession(record);
    } catch (e) {
      console.error('Evaluation failed', e);
    } finally {
      setIsEvaluating(false);
    }
  };

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ maxWidth: '1600px', margin: '0 auto', padding: '12px 20px 60px' }}>
      
      {/* Top Session Navigation & Timer Bar */}
      <div 
        className="glass-card"
        style={{
          padding: '12px 20px',
          marginBottom: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button 
            onClick={onExit}
            className="btn btn-ghost"
            style={{ padding: '6px 12px', fontSize: '13px' }}
          >
            <ArrowLeft size={16} /> Exit Session
          </button>

          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 700 }}>{question.title}</h3>
            <div style={{ display: 'flex', gap: '8px', fontSize: '12px' }}>
              <span className="badge badge-primary">{question.track.toUpperCase()}</span>
              <span className="badge badge-warning">{question.difficulty}</span>
              <span style={{ color: 'var(--text-muted)' }}>{question.category}</span>
            </div>
          </div>
        </div>

        {/* Timer & Speech Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
          {/* AI Narration Toggle */}
          {settings.voiceEnabled && (
            <button
              onClick={handleToggleSpeech}
              className={`btn ${isSpeaking ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '8px 12px', fontSize: '12px' }}
              title="Voice Narration (Read Problem Aloud)"
            >
              {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
              <span>{isSpeaking ? 'Stop Audio' : 'Read Aloud'}</span>
            </button>
          )}

          {/* Countdown Timer */}
          <div 
            className="badge"
            style={{
              padding: '8px 16px',
              fontSize: '15px',
              fontWeight: 700,
              background: timeLeft < 300 ? 'var(--danger-bg)' : 'var(--bg-tertiary)',
              color: timeLeft < 300 ? 'var(--danger)' : 'var(--text-primary)',
              border: timeLeft < 300 ? '1px solid var(--danger)' : '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Clock size={16} />
            <span>{formatTimer(timeLeft)}</span>
          </div>

          {/* Submit Evaluation Button */}
          {!evaluationResult && (
            <button
              onClick={handleSubmitEvaluation}
              disabled={isEvaluating}
              className="btn btn-primary"
              style={{ padding: '8px 18px', fontSize: '13px' }}
            >
              {isEvaluating ? (
                <>
                  <Sparkles size={16} className="spin" /> Evaluating Code...
                </>
              ) : (
                <>
                  <Send size={16} /> Submit for AI Review
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Main Workspace Split Layout */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'minmax(380px, 4.5fr) minmax(500px, 7.5fr)', 
        gap: '16px',
        alignItems: 'start'
      }}>
        
        {/* Left Column: Problem Details, Hints, Notes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Problem Statement Card */}
          <div className="glass-card" style={{ padding: '24px', maxHeight: '55vh', overflowY: 'auto' }}>
            <h4 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-primary)' }}>
              Problem Description
            </h4>
            <div style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-line', marginBottom: '20px' }}>
              {question.description}
            </div>

            {/* Examples */}
            {question.examples && question.examples.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                  Examples:
                </h5>
                {question.examples.map((ex, i) => (
                  <div key={i} className="glass-card" style={{ padding: '10px 14px', background: 'var(--bg-tertiary)', marginBottom: '8px', fontSize: '12px', fontFamily: 'var(--font-mono)' }}>
                    <div><strong>Input:</strong> {ex.input}</div>
                    <div><strong>Output:</strong> {ex.output}</div>
                    {ex.explanation && <div style={{ color: 'var(--text-muted)', marginTop: '4px' }}>{ex.explanation}</div>}
                  </div>
                ))}
              </div>
            )}

            {/* Constraints */}
            {question.constraints && (
              <div>
                <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
                  Constraints:
                </h5>
                <ul style={{ paddingLeft: '20px', fontSize: '12px', color: 'var(--text-muted)' }}>
                  {question.constraints.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Hints Section */}
          <div className="glass-card" style={{ padding: '18px', background: 'var(--bg-card)' }}>
            <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Lightbulb size={16} color="#fbbf24" /> Interviewer Hints ({revealedHints.length}/{question.hints.length})
            </h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {question.hints.map((hint, idx) => (
                <div key={idx}>
                  {revealedHints.includes(idx) ? (
                    <div style={{ padding: '10px 14px', background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.2)', borderRadius: '6px', fontSize: '13px', color: '#fbbf24' }}>
                      <strong>Hint {idx + 1}:</strong> {hint}
                    </div>
                  ) : (
                    <button
                      onClick={() => handleRevealHint(idx)}
                      className="btn btn-secondary"
                      style={{ width: '100%', fontSize: '12px', padding: '8px', justifyContent: 'flex-start' }}
                    >
                      <Lightbulb size={14} /> Reveal Hint #{idx + 1}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Candidate Explanation Notes & Speech Dictation */}
          <div className="glass-card" style={{ padding: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <h4 style={{ fontSize: '13px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FileEdit size={15} /> Your Approach & Thought Process
              </h4>

              {settings.voiceEnabled && (
                <button
                  onClick={handleToggleListening}
                  className={`btn ${isListening ? 'btn-danger' : 'btn-secondary'}`}
                  style={{ padding: '4px 10px', fontSize: '11px' }}
                >
                  {isListening ? <MicOff size={14} /> : <Mic size={14} />}
                  <span>{isListening ? 'Listening...' : 'Voice Dictation'}</span>
                </button>
              )}
            </div>

            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Explain your approach, edge cases considered, and time/space complexity analysis (or use Voice Dictation)..."
              style={{ width: '100%', minHeight: '90px', fontSize: '13px' }}
            />
          </div>

        </div>

        {/* Right Column: Code Editor & Live Evaluation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div style={{ height: evaluationResult ? '460px' : '72vh' }}>
            <CodeEditor
              code={code}
              onChange={setCode}
              language={language}
              onLanguageChange={setLanguage}
              starterCode={question.starterCode[language] || ''}
              testCases={question.testCases}
            />
          </div>

          {/* Live Evaluation Card */}
          {evaluationResult && (
            <EvaluationCard
              evaluation={evaluationResult}
              onViewScorecard={() => completedRecord && onViewScorecard(completedRecord)}
              onNewInterview={onExit}
            />
          )}

        </div>

      </div>

    </div>
  );
};
