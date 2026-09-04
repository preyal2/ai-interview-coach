import React, { useState } from 'react';
import { X, Key, Volume2, Globe, Save, Sparkles, Check } from 'lucide-react';
import { ProgrammingLanguage, UserSettings, GeminiModelVersion } from '../types/interview';

interface SettingsModalProps {
  settings: UserSettings;
  onSave: (newSettings: UserSettings) => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ settings, onSave, onClose }) => {
  const [apiKey, setApiKey] = useState(settings.geminiApiKey || '');
  const [geminiModel, setGeminiModel] = useState<GeminiModelVersion>(settings.geminiModel || 'gemini-3.8-flash');
  const [preferredLanguage, setPreferredLanguage] = useState<ProgrammingLanguage>(settings.preferredLanguage);
  const [voiceEnabled, setVoiceEnabled] = useState(settings.voiceEnabled);
  const [autoRead, setAutoRead] = useState(settings.autoReadQuestion);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...settings,
      geminiApiKey: apiKey.trim(),
      geminiModel,
      preferredLanguage,
      voiceEnabled,
      autoReadQuestion: autoRead
    });
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 800);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '560px',
          padding: '30px',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color-hover)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={20} className="gradient-text" /> Platform Settings
          </h3>
          <button onClick={onClose} className="btn btn-ghost" style={{ padding: '6px' }}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Gemini API Key */}
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
              Google Gemini API Key <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Optional)</span>
            </label>
            <div style={{ position: 'relative' }}>
              <input 
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="AIzaSy..."
                style={{ width: '100%', paddingLeft: '38px' }}
              />
              <Key size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Add your API key to generate unlimited dynamic AI questions. If left blank, the app uses its built-in intelligent evaluation engine.
            </p>
          </div>

          {/* Gemini Model Version Selection */}
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
              Gemini Intelligence Engine / Model
            </label>
            <select 
              value={geminiModel}
              onChange={(e) => setGeminiModel(e.target.value as GeminiModelVersion)}
              style={{ width: '100%' }}
            >
              <option value="gemini-3.8-flash">⚡ Gemini 3.8 Flash (Latest & Recommended — Ultra-Fast Reasoning)</option>
              <option value="gemini-3.7-flash">🧠 Gemini 3.7 Flash (Hybrid Code & Logical Analysis)</option>
              <option value="gemini-2.5-flash">🚀 Gemini 2.5 Flash (Next-Gen Multimodal Speed)</option>
              <option value="gemini-1.5-flash">📦 Gemini 1.5 Flash (Standard Legacy)</option>
            </select>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Powered by Google DeepMind. Features automated multi-tier fallback for 100% evaluation uptime.
            </p>
          </div>

          {/* Preferred Language */}
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
              Default Coding Language
            </label>
            <select 
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value as ProgrammingLanguage)}
              style={{ width: '100%' }}
            >
              <option value="python">Python 3</option>
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="java">Java</option>
              <option value="cpp">C++ 20</option>
            </select>
          </div>

          {/* Audio & Voice Settings */}
          <div className="glass-card" style={{ padding: '16px', background: 'var(--bg-tertiary)' }}>
            <h4 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Volume2 size={16} /> Voice & Speech Preferences
            </h4>
            
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', cursor: 'pointer', marginBottom: '10px' }}>
              <input 
                type="checkbox"
                checked={voiceEnabled}
                onChange={(e) => setVoiceEnabled(e.target.checked)}
                style={{ width: '16px', height: '16px' }}
              />
              <span>Enable AI Voice Narration & Speech Dictation</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', cursor: 'pointer' }}>
              <input 
                type="checkbox"
                checked={autoRead}
                onChange={(e) => setAutoRead(e.target.checked)}
                disabled={!voiceEnabled}
                style={{ width: '16px', height: '16px' }}
              />
              <span style={{ color: voiceEnabled ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                Automatically read aloud interview questions upon starting
              </span>
            </label>
          </div>

          {/* Save Button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {savedToast ? <Check size={16} /> : <Save size={16} />}
              <span>{savedToast ? 'Saved!' : 'Save Preferences'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
