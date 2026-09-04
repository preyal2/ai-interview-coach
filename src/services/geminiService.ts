import { EvaluationScore, InterviewQuestion, ProgrammingLanguage, TrackId, DifficultyLevel, GeminiModelVersion } from '../types/interview';
import { MOCK_QUESTIONS } from '../data/mockQuestions';

export class GeminiService {
  private static readonly FALLBACK_MODELS: string[] = [
    'gemini-3.8-flash',
    'gemini-3.7-flash',
    'gemini-2.5-flash',
    'gemini-1.5-flash'
  ];

  /**
   * Helper to execute Gemini content generation with multi-tier model fallback
   */
  private static async executeGeminiPrompt(
    prompt: string,
    apiKey: string,
    primaryModel: string = 'gemini-3.8-flash'
  ): Promise<string | null> {
    const modelsToTry = [
      primaryModel,
      ...this.FALLBACK_MODELS.filter(m => m !== primaryModel)
    ];

    let lastError: Error | null = null;

    for (const model of modelsToTry) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' }
          })
        });

        if (response.ok) {
          const data = await response.json();
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) return text;
        } else {
          console.warn(`Gemini model ${model} request failed (${response.status} ${response.statusText}), attempting fallback...`);
          lastError = new Error(`Gemini ${model} error: ${response.statusText}`);
        }
      } catch (err) {
        console.warn(`Error connecting to Gemini model ${model}:`, err);
        lastError = err as Error;
      }
    }

    if (lastError) throw lastError;
    return null;
  }

  /**
   * Generates or fetches an interview question
   */
  public static async getQuestion(
    track: TrackId,
    difficulty: DifficultyLevel,
    apiKey?: string,
    model: GeminiModelVersion = 'gemini-3.8-flash'
  ): Promise<InterviewQuestion> {
    if (apiKey && apiKey.trim().length > 10) {
      try {
        const generated = await this.generateQuestionWithGemini(track, difficulty, apiKey, model);
        if (generated) return generated;
      } catch (e) {
        console.warn('Gemini question generation fallback to local bank:', e);
      }
    }

    // Filter matching mock questions
    const matching = MOCK_QUESTIONS.filter(q => q.track === track);
    if (matching.length > 0) {
      const matchDiff = matching.filter(q => q.difficulty === difficulty);
      const pool = matchDiff.length > 0 ? matchDiff : matching;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    return MOCK_QUESTIONS[0];
  }

  private static async generateQuestionWithGemini(
    track: TrackId,
    difficulty: DifficultyLevel,
    apiKey: string,
    model: GeminiModelVersion = 'gemini-3.8-flash'
  ): Promise<InterviewQuestion | null> {
    const prompt = `You are a Principal Software Engineer conducting a technical coding interview.
Generate a realistic, challenging, high-quality interview question for the track: "${track}" at difficulty level: "${difficulty}".

Return ONLY valid JSON matching this exact structure:
{
  "id": "gen-${Date.now()}",
  "title": "Problem Title",
  "track": "${track}",
  "difficulty": "${difficulty}",
  "category": "Topic Name",
  "timeLimitMinutes": 25,
  "description": "Full markdown problem description...",
  "constraints": ["constraint 1", "constraint 2"],
  "examples": [{"input": "...", "output": "...", "explanation": "..."}],
  "starterCode": {
    "python": "def solution(...):\\n    pass",
    "javascript": "function solution(...) {\\n}",
    "typescript": "function solution(...): ... {\\n}",
    "java": "class Solution {\\n}",
    "cpp": "class Solution {\\n};"
  },
  "testCases": [{"id": "t1", "input": "...", "expectedOutput": "..."}],
  "hints": ["Hint 1", "Hint 2"],
  "evaluationCriteria": ["Optimal Time/Space", "Edge Cases", "Code Readability"]
}`;

    const text = await this.executeGeminiPrompt(prompt, apiKey, model);
    if (!text) return null;

    return JSON.parse(text) as InterviewQuestion;
  }

  /**
   * Evaluates the candidate's code and interview performance
   */
  public static async evaluateSubmission(
    question: InterviewQuestion,
    candidateCode: string,
    language: ProgrammingLanguage,
    candidateNotes: string,
    durationSeconds: number,
    apiKey?: string,
    model: GeminiModelVersion = 'gemini-3.8-flash'
  ): Promise<EvaluationScore> {
    if (apiKey && apiKey.trim().length > 10) {
      try {
        const liveEval = await this.evaluateWithGemini(
          question,
          candidateCode,
          language,
          candidateNotes,
          durationSeconds,
          apiKey,
          model
        );
        if (liveEval) return liveEval;
      } catch (e) {
        console.warn('Gemini evaluation fallback to intelligent local analyzer:', e);
      }
    }

    // Intelligent local fallback evaluation
    return this.evaluateLocally(question, candidateCode, language, candidateNotes, durationSeconds);
  }

  private static async evaluateWithGemini(
    question: InterviewQuestion,
    code: string,
    language: ProgrammingLanguage,
    notes: string,
    durationSeconds: number,
    apiKey: string,
    model: GeminiModelVersion = 'gemini-3.8-flash'
  ): Promise<EvaluationScore | null> {
    const prompt = `You are a Staff Technical Interviewer evaluating a candidate's solution.
Problem: "${question.title}" (${question.difficulty} difficulty, Track: ${question.track})
Description: ${question.description}
Candidate's Language: ${language}
Time Spent: ${Math.round(durationSeconds / 60)} minutes
Candidate Code:
\`\`\`${language}
${code}
\`\`\`
Candidate Notes / Explanation: "${notes}"

Provide an in-depth, fair, constructive technical assessment.
Return ONLY valid JSON matching this schema:
{
  "overallScore": 88,
  "grade": "A",
  "metrics": {
    "codeQuality": 90,
    "algorithmicEfficiency": 85,
    "problemUnderstanding": 90,
    "edgeCaseHandling": 80,
    "communicationClarity": 85
  },
  "timeComplexity": "O(N)",
  "spaceComplexity": "O(1)",
  "strengths": ["Clear variable naming", "Optimal linear time complexity"],
  "areasForImprovement": ["Consider empty array edge case", "Add explanatory comments"],
  "detailedFeedback": "Markdown formatted breakdown of candidate's approach...",
  "optimizedSolutionSnippet": "Optional clean code snippet...",
  "interviewReadinessSummary": "Strong hire recommendation for senior level rounds."
}`;

    const text = await this.executeGeminiPrompt(prompt, apiKey, model);
    if (!text) return null;

    return JSON.parse(text) as EvaluationScore;
  }

  private static evaluateLocally(
    question: InterviewQuestion,
    code: string,
    language: ProgrammingLanguage,
    notes: string,
    durationSeconds: number
  ): EvaluationScore {
    const lines = code.split('\n').filter(l => l.trim().length > 0 && !l.trim().startsWith('#') && !l.trim().startsWith('//'));
    const isStarter = lines.length <= 4 || code.includes('pass') || code.includes('return [];') || code.includes('return 0;');

    // Algorithmic heuristics
    let quality = 75;
    let efficiency = 75;
    let understanding = 80;
    let edgeCases = 70;
    let communication = notes.length > 50 ? 85 : 70;

    let timeComplexity = 'O(N)';
    let spaceComplexity = 'O(1)';

    if (isStarter) {
      quality = 40;
      efficiency = 40;
      understanding = 45;
      edgeCases = 35;
      communication = 40;
      timeComplexity = 'Incomplete';
      spaceComplexity = 'Incomplete';
    } else {
      if (code.includes('for') && code.includes('while') || (code.match(/for /g) || []).length >= 2) {
        efficiency = 70;
        timeComplexity = 'O(N²) or O(N log N)';
      } else if (code.includes('map') || code.includes('dict') || code.includes('{') || code.includes('Set') || code.includes('defaultdict')) {
        efficiency = 90;
        spaceComplexity = 'O(N)';
      }

      if (code.length > 150) quality += 10;
      if (notes.length > 80) communication += 10;
      if (code.includes('if not') || code.includes('== 0') || code.includes('null') || code.includes('None')) edgeCases += 15;
    }

    quality = Math.min(98, Math.max(30, quality));
    efficiency = Math.min(98, Math.max(30, efficiency));
    understanding = Math.min(98, Math.max(30, understanding));
    edgeCases = Math.min(98, Math.max(30, edgeCases));
    communication = Math.min(98, Math.max(30, communication));

    const overallScore = Math.round((quality + efficiency + understanding + edgeCases + communication) / 5);

    let grade: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D' = 'B';
    if (overallScore >= 93) grade = 'A+';
    else if (overallScore >= 85) grade = 'A';
    else if (overallScore >= 78) grade = 'B+';
    else if (overallScore >= 70) grade = 'B';
    else if (overallScore >= 55) grade = 'C';
    else grade = 'D';

    return {
      overallScore,
      grade,
      metrics: {
        codeQuality: quality,
        algorithmicEfficiency: efficiency,
        problemUnderstanding: understanding,
        edgeCaseHandling: edgeCases,
        communicationClarity: communication
      },
      timeComplexity,
      spaceComplexity,
      strengths: isStarter
        ? ['Good start on setting up the workspace']
        : [
            'Demonstrated structured problem-solving approach',
            `Effective utilization of ${language} idiomatic syntax`,
            'Logical separation of core algorithm and edge checks'
          ],
      areasForImprovement: isStarter
        ? ['Complete the full algorithm implementation', 'Add explanatory notes regarding your thought process']
        : [
            'Ensure all edge cases (null inputs, empty sequences, duplicates) are explicitly tested',
            'Consider discussing memory trade-offs during live coding'
          ],
      detailedFeedback: isStarter
        ? `The solution appears incomplete. During real interviews, make sure to write a working brute-force solution first if stuck, then optimize progressively.`
        : `Strong effort! The candidate implemented the core logic for **${question.title}** in approximately ${Math.round(durationSeconds / 60)} minutes. The code demonstrates good structural clarity and algorithmic direction with estimated ${timeComplexity} runtime complexity.`,
      optimizedSolutionSnippet: `# Recommended clean pattern:\n# Always validate input boundaries first, then apply optimal hash/pointer logic.`,
      interviewReadinessSummary: overallScore >= 80
        ? 'Excellent performance! Candidate shows strong technical readiness for tier-1 tech interviews.'
        : 'Good foundation. Practice more sliding window, graph, and edge-case testing under timed constraints.'
    };
  }
}
