export type TrackId = 'dsa' | 'frontend' | 'backend' | 'system-design' | 'behavioral';

export type DifficultyLevel = 'Junior' | 'Mid-Level' | 'Senior';

export type ProgrammingLanguage = 'python' | 'javascript' | 'typescript' | 'java' | 'cpp';

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  explanation?: string;
}

export interface InterviewQuestion {
  id: string;
  title: string;
  track: TrackId;
  difficulty: DifficultyLevel;
  category: string;
  timeLimitMinutes: number;
  description: string;
  constraints?: string[];
  examples?: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  starterCode: Record<ProgrammingLanguage, string>;
  testCases?: TestCase[];
  hints: string[];
  evaluationCriteria: string[];
}

export interface TestResult {
  testCaseId: string;
  passed: boolean;
  actualOutput: string;
  executionTimeMs: number;
  error?: string;
}

export interface EvaluationScore {
  overallScore: number; // 0 to 100
  grade: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D';
  metrics: {
    codeQuality: number;       // 0 - 100
    algorithmicEfficiency: number; // 0 - 100
    problemUnderstanding: number;  // 0 - 100
    edgeCaseHandling: number;     // 0 - 100
    communicationClarity: number; // 0 - 100
  };
  timeComplexity: string;
  spaceComplexity: string;
  strengths: string[];
  areasForImprovement: string[];
  detailedFeedback: string;
  optimizedSolutionSnippet?: string;
  interviewReadinessSummary: string;
}

export interface InterviewSessionRecord {
  id: string;
  timestamp: number;
  question: InterviewQuestion;
  language: ProgrammingLanguage;
  candidateCode: string;
  candidateNotes: string;
  durationSeconds: number;
  evaluation: EvaluationScore;
}

export type GeminiModelVersion = 'gemini-3.8-flash' | 'gemini-3.7-flash' | 'gemini-2.5-flash' | 'gemini-1.5-flash';

export interface UserSettings {
  geminiApiKey: string;
  geminiModel?: GeminiModelVersion;
  preferredLanguage: ProgrammingLanguage;
  voiceEnabled: boolean;
  autoReadQuestion: boolean;
  theme: 'dark' | 'light';
  difficulty: DifficultyLevel;
}

