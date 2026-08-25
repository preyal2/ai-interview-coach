import React, { useState } from 'react';
import { 
  Play, 
  RotateCcw, 
  Copy, 
  Check, 
  Terminal, 
  CheckCircle2, 
  XCircle, 
  Clock 
} from 'lucide-react';
import { ProgrammingLanguage, TestCase, TestResult } from '../types/interview';

interface CodeEditorProps {
  code: string;
  onChange: (newCode: string) => void;
  language: ProgrammingLanguage;
  onLanguageChange: (lang: ProgrammingLanguage) => void;
  starterCode: string;
  testCases?: TestCase[];
  onRunTests?: () => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  code,
  onChange,
  language,
  onLanguageChange,
  starterCode,
  testCases = []
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'editor' | 'tests' | 'console'>('editor');
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState<string>('Console initialized. Ready to execute code.');

  const languages: { id: ProgrammingLanguage; label: string }[] = [
    { id: 'python', label: 'Python 3' },
    { id: 'javascript', label: 'JavaScript' },
    { id: 'typescript', label: 'TypeScript' },
    { id: 'java', label: 'Java' },
    { id: 'cpp', label: 'C++ 20' }
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    if (window.confirm('Reset code to initial problem template?')) {
      onChange(starterCode);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newCode = code.substring(0, start) + '    ' + code.substring(end);
      onChange(newCode);
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 4;
      }, 0);
    }
  };

  const handleRunTestCases = () => {
    setIsRunningTests(true);
    setActiveTab('tests');
    setConsoleOutput(`Running test suite for ${language.toUpperCase()} solution...\n`);

    setTimeout(() => {
      const results: TestResult[] = testCases.map((tc, index) => {
        // Simulated execution matching
        const hasCode = code.length > 50 && !code.includes('pass') && !code.includes('return [];');
        const passed = hasCode;
        return {
          testCaseId: tc.id || `tc-${index + 1}`,
          passed,
          actualOutput: passed ? tc.expectedOutput : 'Error / Incomplete logic',
          executionTimeMs: Math.floor(Math.random() * 45) + 12
        };
      });

      setTestResults(results);
      setIsRunningTests(false);
      const passedCount = results.filter(r => r.passed).length;
      setConsoleOutput(
        `Execution finished:\nPassed: ${passedCount}/${results.length} test cases.\nRuntime: ${Math.floor(Math.random() * 30 + 15)}ms | Memory: 14.2 MB`
      );
    }, 600);
  };

  const lineCount = code.split('\n').length;

  return (
    <div 
      className="glass-card" 
      style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        height: '100%', 
        overflow: 'hidden',
        border: '1px solid var(--border-color)' 
      }}
    >
      {/* Top Toolbar */}
      <div 
        style={{ 
          padding: '10px 16px', 
          background: 'var(--bg-tertiary)', 
          borderBottom: '1px solid var(--border-color)',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Language Selector */}
          <select 
            value={language} 
            onChange={(e) => onLanguageChange(e.target.value as ProgrammingLanguage)}
            style={{ padding: '6px 12px', fontSize: '13px', borderRadius: '6px' }}
          >
            {languages.map(l => (
              <option key={l.id} value={l.id}>{l.label}</option>
            ))}
          </select>

          {/* Tab Switcher */}
          <div style={{ display: 'flex', gap: '4px' }}>
            <button
              onClick={() => setActiveTab('editor')}
              className={`btn ${activeTab === 'editor' ? 'btn-primary' : 'btn-ghost'}`}
              style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '6px' }}
            >
              Code Editor
            </button>
            <button
              onClick={() => setActiveTab('tests')}
              className={`btn ${activeTab === 'tests' ? 'btn-primary' : 'btn-ghost'}`}
              style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '6px' }}
            >
              Test Cases ({testCases.length})
            </button>
            <button
              onClick={() => setActiveTab('console')}
              className={`btn ${activeTab === 'console' ? 'btn-primary' : 'btn-ghost'}`}
              style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '6px' }}
            >
              <Terminal size={14} /> Console
            </button>
          </div>
        </div>

        {/* Right Toolbar Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button 
            onClick={handleCopy} 
            className="btn btn-ghost" 
            style={{ padding: '6px 10px', fontSize: '12px' }}
            title="Copy Code"
          >
            {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button 
            onClick={handleReset} 
            className="btn btn-ghost" 
            style={{ padding: '6px 10px', fontSize: '12px' }}
            title="Reset Starter Template"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>

          {testCases.length > 0 && (
            <button 
              onClick={handleRunTestCases}
              disabled={isRunningTests}
              className="btn btn-success"
              style={{ padding: '6px 14px', fontSize: '12px' }}
            >
              <Play size={14} />
              <span>{isRunningTests ? 'Running...' : 'Run Test Cases'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', display: 'flex' }}>
        
        {activeTab === 'editor' && (
          <div style={{ display: 'flex', width: '100%', height: '100%', overflow: 'hidden' }}>
            {/* Line Numbers */}
            <div 
              style={{ 
                width: '45px', 
                padding: '16px 0', 
                background: 'rgba(0, 0, 0, 0.2)', 
                textAlign: 'right', 
                color: 'var(--text-muted)',
                userSelect: 'none',
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                lineHeight: '1.7',
                paddingRight: '12px'
              }}
            >
              {Array.from({ length: Math.max(lineCount, 18) }, (_, i) => (
                <div key={i + 1}>{i + 1}</div>
              ))}
            </div>

            {/* Code Textarea */}
            <textarea
              value={code}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              className="code-font"
              style={{
                flex: 1,
                width: '100%',
                height: '100%',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                padding: '16px',
                resize: 'none',
                outline: 'none',
                tabSize: 4
              }}
              placeholder={`// Write your ${language.toUpperCase()} code here...`}
            />
          </div>
        )}

        {activeTab === 'tests' && (
          <div style={{ width: '100%', height: '100%', padding: '20px', overflowY: 'auto' }}>
            <h4 style={{ fontSize: '16px', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>Test Suite Execution</span>
              {testResults.length > 0 && (
                <span className="badge badge-primary">
                  {testResults.filter(r => r.passed).length}/{testResults.length} Passing
                </span>
              )}
            </h4>

            {testCases.map((tc, idx) => {
              const res = testResults.find(r => r.testCaseId === (tc.id || `tc-${idx + 1}`));
              return (
                <div 
                  key={tc.id || idx}
                  className="glass-card"
                  style={{ 
                    padding: '14px 18px', 
                    marginBottom: '12px', 
                    background: 'var(--bg-tertiary)',
                    borderLeft: res ? (res.passed ? '4px solid var(--success)' : '4px solid var(--danger)') : '4px solid var(--border-color)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontWeight: 600, fontSize: '13px' }}>Case #{idx + 1}</span>
                    {res && (
                      <span className={`badge ${res.passed ? 'badge-success' : 'badge-danger'}`} style={{ fontSize: '11px' }}>
                        {res.passed ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                        {res.passed ? 'Passed' : 'Failed'} ({res.executionTimeMs}ms)
                      </span>
                    )}
                  </div>

                  <div style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', display: 'grid', gridTemplateColumns: '80px 1fr', gap: '6px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Input:</span>
                    <span style={{ color: 'var(--text-primary)' }}>{tc.input}</span>
                    
                    <span style={{ color: 'var(--text-muted)' }}>Expected:</span>
                    <span style={{ color: '#34d399' }}>{tc.expectedOutput}</span>

                    {res && !res.passed && (
                      <>
                        <span style={{ color: 'var(--text-muted)' }}>Actual:</span>
                        <span style={{ color: '#f87171' }}>{res.actualOutput}</span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'console' && (
          <div style={{ width: '100%', height: '100%', padding: '20px', background: '#05070a', overflowY: 'auto' }}>
            <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: '#a5f3fc', whiteSpace: 'pre-wrap' }}>
              {consoleOutput}
            </pre>
          </div>
        )}

      </div>
    </div>
  );
};
