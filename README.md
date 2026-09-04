# 🤖 InterviewAI — Smart Technical Mock Interview & Coding Coach

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-22c55e?style=for-the-badge&logo=github&logoColor=white)](https://preyal2.github.io/ai-interview-coach/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Gemini 3.8](https://img.shields.io/badge/Google_Gemini-3.8_Flash-8E75FF?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> **InterviewAI** is an intelligent mock interview and coding preparation platform designed to help engineers master FAANG and Tier-1 technical interviews. Powered by next-generation **Google Gemini 3.8 Flash**, featuring multi-domain interview tracks, live code sandbox execution, speech interaction, and granular AI evaluation scorecards.

🔗 **Live Application (GitHub Pages)**: [https://preyal2.github.io/ai-interview-coach/](https://preyal2.github.io/ai-interview-coach/)

---

## ✨ Key Features

- 🎯 **5 Specialized Interview Tracks**:
  - 🧩 **Data Structures & Algorithms (DSA)**: Arrays, Two Pointers, Trees, Graphs, DP, Sliding Window.
  - 🎨 **Frontend Engineering**: React Internals, Custom Hooks, Async Rendering, Web Performance.
  - ⚡ **Backend & Distributed Systems**: Concurrency, Caching (Redis), Rate Limiting, Idempotency.
  - 🏛️ **System Design**: High Availability, Sharding, Message Brokers (Kafka), URL Shorteners.
  - 🤝 **Behavioral (STAR Method)**: Incident Response, Leadership, Conflict Resolution.
- ⚡ **Next-Gen Gemini 3.8 Intelligence Engine**: Dynamic question generation & in-depth code evaluation using Google Gemini 3.8 Flash, with configurable model versions (Gemini 3.8, 3.7, 2.5, 1.5) and automated fallback cascade.
- 👨‍💻 **Interactive Code Sandbox**: Multi-language code editor (Python, JavaScript, TypeScript, Java, C++) with indentation, line numbers, and live test case verification.
- 🎙️ **Speech Synthesis & Recognition**: Real-time AI question voice narration and speech-to-text dictation for candidate approach explanations.
- 📊 **Deep AI Evaluation Engine**: Multi-criteria scoring across Code Quality, Algorithmic Efficiency, Edge Cases, and Communication with estimated Time/Space Complexity.
- 🏆 **Exportable Scorecards**: Official candidate readiness report cards with letter grades (A+, A, B, etc.) and copyable Markdown/PDF formats.
- 🔒 **Privacy-First & Offline Ready**: Runs with built-in intelligent evaluation heuristics out of the box, with optional custom Google Gemini API key integration.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| **Build & Tooling** | [Vite 6](https://vitejs.dev/) |
| **AI Integration** | [Google Gemini 3.8 Flash API](https://ai.google.dev/) (with multi-tier fallback to 3.7/2.5/1.5) |
| **Icons & UI** | [Lucide React](https://lucide.dev/), Canvas Confetti |
| **Voice / Audio** | Native Web Speech API (`SpeechSynthesis`, `webkitSpeechRecognition`) |
| **Hosting & CI/CD** | [GitHub Pages](https://pages.github.com/) via GitHub Actions |

---

## 📂 Repository Structure

```text
ai-interview-coach/
├── .github/workflows/          # Automated GitHub Pages CI/CD workflow
│   └── deploy.yml
├── public/                     # Static assets and favicon
├── src/
│   ├── components/             # React UI components
│   │   ├── Navbar.tsx          # Brand header and theme switch
│   │   ├── TrackSelector.tsx   # Domain picker & stats overview
│   │   ├── InterviewSession.tsx# Split-screen interview workspace
│   │   ├── CodeEditor.tsx      # Multi-language editor & test runner
│   │   ├── EvaluationCard.tsx  # Assessment breakdown & metrics
│   │   ├── ScorecardModal.tsx  # Printable report card & confetti
│   │   ├── HistoryView.tsx     # Past session log & analytics
│   │   └── SettingsModal.tsx   # Custom Gemini API key & voice settings
│   ├── data/                   # Interview tracks and question banks
│   ├── services/               # Gemini AI, Speech, and Storage services
│   ├── styles/                 # Glassmorphic CSS design system
│   ├── types/                  # TypeScript interface definitions
│   ├── App.tsx                 # Root controller
│   └── main.tsx                # Entry point
├── ARCHITECTURE.md             # In-depth system design & data flow document
├── netlify.toml                # Netlify deployment configuration
├── vercel.json                 # Vercel deployment configuration
└── package.json
```

---

## 🚀 Quick Start (Local Setup)

```bash
git clone https://github.com/preyal2/ai-interview-coach.git
cd ai-interview-coach
npm install
npm run dev
```
Navigate to `http://localhost:5173` to explore.

---

## 🌟 Author

- **GitHub**: [@preyal2](https://github.com/preyal2)
- **Live Demo**: [https://preyal2.github.io/ai-interview-coach/](https://preyal2.github.io/ai-interview-coach/)
