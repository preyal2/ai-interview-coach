# 🏛️ Architecture & System Design — InterviewAI Coach

An in-depth guide to the software architecture, data flow, evaluation heuristics, and speech integration of the **InterviewAI Mock Interview Platform**.

---

## 1. System Overview

InterviewAI is built as a modular, responsive Single-Page Application (SPA) utilizing **React 18**, **TypeScript**, and **Vite**, with multi-track AI evaluation powered by **Google Gemini LLM** and custom fallback heuristic engines.

```mermaid
graph TD
    A[User / Candidate] -->|Select Track & Difficulty| B[Track Selector UI]
    B -->|Initialize Question| C[Gemini AI Service / Question Bank]
    C -->|Render Workspace| D[Interview Session Workspace]
    D -->|Speech Synthesis| E[Web Speech API Audio Narration]
    D -->|Speech Recognition| F[Voice Dictation Scratchpad]
    D -->|Code & Test Execution| G[Multi-Language Code Sandbox]
    D -->|Submit Code| H[AI Evaluation Engine]
    H -->|Gemini 3.8 Flash API / Local Fallback| I[Evaluation Scorecard & Metrics]
    I -->|Persist Result| J[LocalStorage Session History]
    I -->|Export / Share| K[Markdown & PDF Scorecard]
```

---

## 2. Component Hierarchy & Data Flow

```text
src/
├── App.tsx                     # Global Root Controller & State
│   ├── Navbar.tsx              # Brand, Streak, History & Theme controls
│   ├── TrackSelector.tsx       # Domain picker (DSA, FE, BE, System Design, Behavioral)
│   ├── InterviewSession.tsx    # Live Interview Workspace (Split View)
│   │   ├── Speech Controls     # Web Speech API Narration & Audio
│   │   ├── Problem Details     # Constraints, Markdown description, Hints
│   │   ├── CodeEditor.tsx      # Multi-Language Editor, Line Numbers, Test Runner
│   │   └── EvaluationCard.tsx  # Granular Competency Breakdown & Feedback
│   ├── ScorecardModal.tsx      # Detailed Candidate Readiness Report & Confetti
│   ├── HistoryView.tsx         # Past Sessions & Performance Analytics
│   └── SettingsModal.tsx       # Custom API Key & Audio Configuration
```

---

## 3. Core Subsystems

### 3.1 AI Question Generation & Evaluation Engine (`geminiService.ts`)
- **Dual Mode Intelligence**:
  1. **Live Gemini 3.8 Flash Integration (with 3.7/2.5/1.5 Fallback)**: When an API key is provided, dynamically constructs prompts adhering to strict JSON schemas for real-time problem variation and contextual code reviews.
  2. **Deterministic Heuristic Fallback**: Evaluates algorithmic structures (loop nesting, hash tables, early exits, input sanitization) to compute ratings across 5 key competencies:
     - *Code Quality & Cleanliness*
     - *Algorithmic Efficiency*
     - *Problem Understanding*
     - *Edge Case Handling*
     - *Communication & Reasoning*

### 3.2 Speech Synthesis & Recognition (`speechService.ts`)
- **Narration**: Cleans markdown formatting and reads questions using the browser's `SpeechSynthesisUtterance` with natural voice selection.
- **Dictation**: Captures real-time candidate verbal explanations using `webkitSpeechRecognition` and streams transcripts directly into the candidate notes scratchpad.

### 3.3 State Persistence (`storageService.ts`)
- Implements a resilient `localStorage` schema for candidate preferences, API keys, completed interview logs, and historical performance tracking.

---

## 4. Deployment Architecture

The application is bundled into a lightweight static build via **Vite** and deployed globally with edge caching on **Netlify** or **Vercel**:
- `netlify.toml`: Handles client-side routing rewrites (`/* -> /index.html 200`).
- `vercel.json`: Configures framework-level static asset routing.
