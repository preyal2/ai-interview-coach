import { InterviewQuestion } from '../types/interview';

export const MOCK_QUESTIONS: InterviewQuestion[] = [
  // DSA Track
  {
    id: 'dsa-1',
    title: 'Two Sum & Target Index Pairs',
    track: 'dsa',
    difficulty: 'Junior',
    category: 'Hash Tables & Arrays',
    timeLimitMinutes: 20,
    description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice. You can return the answer in any order.`,
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.'
    ],
    examples: [
      {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
      },
      {
        input: 'nums = [3, 2, 4], target = 6',
        output: '[1, 2]'
      }
    ],
    starterCode: {
      python: `class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        # Write your optimal O(n) solution here\n        pass\n`,
      javascript: `/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nfunction twoSum(nums, target) {\n  // Write your optimal O(n) solution here\n}\n`,
      typescript: `function twoSum(nums: number[], target: number): number[] {\n  // Write your optimal O(n) solution here\n  return [];\n}\n`,
      java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your solution here\n        return new int[]{};\n    }\n}\n`,
      cpp: `#include <vector>\n#include <unordered_map>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Write your solution here\n        return {};\n    }\n};\n`
    },
    testCases: [
      { id: 't1', input: '[2,7,11,15], 9', expectedOutput: '[0,1]' },
      { id: 't2', input: '[3,2,4], 6', expectedOutput: '[1,2]' },
      { id: 't3', input: '[3,3], 6', expectedOutput: '[0,1]' }
    ],
    hints: [
      'A brute-force O(n^2) approach checks every pair.',
      'Can you use a Hash Map (dictionary) to remember visited numbers and their indices in O(1) lookup time?',
      'Check if (target - current_num) already exists in your map.'
    ],
    evaluationCriteria: [
      'Optimal O(n) Time Complexity and O(n) Space Complexity',
      'Handling duplicate elements correctly',
      'Clean variable naming and clear reasoning'
    ]
  },
  {
    id: 'dsa-2',
    title: 'Longest Substring Without Repeating Characters',
    track: 'dsa',
    difficulty: 'Mid-Level',
    category: 'Sliding Window & Hash Sets',
    timeLimitMinutes: 25,
    description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    constraints: [
      '0 <= s.length <= 5 * 10^4',
      's consists of English letters, digits, symbols and spaces.'
    ],
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with the length of 3.' },
      { input: 's = "bbbbb"', output: '1', explanation: 'The answer is "b", with the length of 1.' },
      { input: 's = "pwwkew"', output: '3', explanation: 'The answer is "wke", with the length of 3.' }
    ],
    starterCode: {
      python: `class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        # Sliding window approach\n        pass\n`,
      javascript: `function lengthOfLongestSubstring(s) {\n  // Sliding window approach\n}\n`,
      typescript: `function lengthOfLongestSubstring(s: string): number {\n  // Sliding window approach\n  return 0;\n}\n`,
      java: `class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        return 0;\n    }\n}\n`,
      cpp: `#include <string>\n#include <unordered_map>\nusing namespace std;\n\nclass Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        return 0;\n    }\n};\n`
    },
    testCases: [
      { id: 't1', input: '"abcabcbb"', expectedOutput: '3' },
      { id: 't2', input: '"bbbbb"', expectedOutput: '1' },
      { id: 't3', input: '"pwwkew"', expectedOutput: '3' },
      { id: 't4', input: '""', expectedOutput: '0' }
    ],
    hints: [
      'Maintain a dynamic sliding window [left, right].',
      'Use a hash map to store the last seen index of each character to jump the left pointer forward directly.'
    ],
    evaluationCriteria: [
      'O(n) time complexity using single-pass sliding window',
      'Boundary cases: empty string, single character string, all identical characters'
    ]
  },
  {
    id: 'dsa-3',
    title: 'Trapping Rain Water',
    track: 'dsa',
    difficulty: 'Senior',
    category: 'Two Pointers & Monotonic Stack',
    timeLimitMinutes: 30,
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is \`1\`, compute how much water it can trap after raining.`,
    constraints: [
      'n == height.length',
      '1 <= n <= 2 * 10^4',
      '0 <= height[i] <= 10^5'
    ],
    examples: [
      {
        input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
        output: '6',
        explanation: 'The elevation map traps 6 units of rain water.'
      }
    ],
    starterCode: {
      python: `class Solution:\n    def trap(self, height: list[int]) -> int:\n        # Two pointers O(n) time, O(1) space\n        pass\n`,
      javascript: `function trap(height) {\n  // Write optimal solution\n}\n`,
      typescript: `function trap(height: number[]): number {\n  return 0;\n}\n`,
      java: `class Solution {\n    public int trap(int[] height) {\n        return 0;\n    }\n}\n`,
      cpp: `#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    int trap(vector<int>& height) {\n        return 0;\n    }\n};\n`
    },
    testCases: [
      { id: 't1', input: '[0,1,0,2,1,0,1,3,2,1,2,1]', expectedOutput: '6' },
      { id: 't2', input: '[4,2,0,3,2,5]', expectedOutput: '9' }
    ],
    hints: [
      'Water at index i is determined by min(max_left, max_right) - height[i].',
      'Can you optimize space to O(1) using two pointers starting from left and right?'
    ],
    evaluationCriteria: [
      'O(n) time complexity and O(1) auxiliary space',
      'Precise boundary condition management'
    ]
  },

  // Frontend Track
  {
    id: 'fe-1',
    title: 'Implement Custom useDebounce Hook with Cancelation',
    track: 'frontend',
    difficulty: 'Mid-Level',
    category: 'React Hooks & Asynchronous UI',
    timeLimitMinutes: 25,
    description: `Implement a production-grade custom React hook \`useDebounce<T>(value: T, delayMs: number)\` that delays updating the returned value until \`delayMs\` milliseconds have passed since the last change.

Additionally, support an optional cleanup/cancelation trigger to avoid memory leaks on unmount.`,
    starterCode: {
      typescript: `import { useState, useEffect } from 'react';\n\nexport function useDebounce<T>(value: T, delayMs: number): T {\n  // Implement your hook here\n  const [debouncedValue, setDebouncedValue] = useState<T>(value);\n\n  useEffect(() => {\n    // Timer logic and cleanup\n  }, [value, delayMs]);\n\n  return debouncedValue;\n}\n`,
      javascript: `import { useState, useEffect } from 'react';\n\nexport function useDebounce(value, delayMs) {\n  // Implement your hook here\n}\n`,
      python: `# Conceptual frontend hook emulation in Python\nimport time\n\nclass Debouncer:\n    def __init__(self, delay_ms: int):\n        self.delay_ms = delay_ms\n`,
      java: `// Java emulation of debounce logic\npublic class Debouncer {\n    private final long delayMs;\n    public Debouncer(long delayMs) { this.delayMs = delayMs; }\n}\n`,
      cpp: `// C++ emulation of debounce logic\nclass Debouncer {\n};\n`
    },
    hints: [
      'Use `setTimeout` inside `useEffect` and ensure you return a cleanup function calling `clearTimeout`.',
      'Make sure dependencies of `useEffect` are `[value, delayMs]`.'
    ],
    evaluationCriteria: [
      'Correct timer reset on rapid value changes',
      'Proper cleanup on component unmount',
      'Type safety with TypeScript generics'
    ]
  },

  // Backend Track
  {
    id: 'be-1',
    title: 'Design a Sliding Window Rate Limiter Middleware',
    track: 'backend',
    difficulty: 'Senior',
    category: 'API Rate Limiting & Concurrency',
    timeLimitMinutes: 30,
    description: `Design an in-memory sliding window rate limiter class \`RateLimiter\` that allows a maximum of \`limit\` requests within a rolling time window of \`windowSeconds\` per client identifier (IP / API key).

Methods to implement:
- \`allow_request(client_id: str) -> bool\`: Returns \`True\` if the request is permitted, or \`False\` if rate-limited.`,
    starterCode: {
      python: `import time\nfrom collections import deque, defaultdict\n\nclass RateLimiter:\n    def __init__(self, limit: int, window_seconds: int):\n        self.limit = limit\n        self.window_seconds = window_seconds\n        self.clients = defaultdict(deque)\n\n    def allow_request(self, client_id: str) -> bool:\n        current_time = time.time()\n        # Implement sliding window timestamp eviction\n        return True\n`,
      typescript: `export class RateLimiter {\n  private limit: number;\n  private windowSeconds: number;\n  private clients: Map<string, number[]> = new Map();\n\n  constructor(limit: number, windowSeconds: number) {\n    this.limit = limit;\n    this.windowSeconds = windowSeconds;\n  }\n\n  allowRequest(clientId: string): boolean {\n    const now = Date.now() / 1000;\n    // Implement sliding window\n    return true;\n  }\n}\n`,
      javascript: `export class RateLimiter {\n  constructor(limit, windowSeconds) {\n    this.limit = limit;\n    this.windowSeconds = windowSeconds;\n  }\n  allowRequest(clientId) {\n    return true;\n  }\n}\n`,
      java: `import java.util.*;\n\npublic class RateLimiter {\n    private final int limit;\n    private final int windowSeconds;\n    public RateLimiter(int limit, int windowSeconds) {\n        this.limit = limit;\n        this.windowSeconds = windowSeconds;\n    }\n    public boolean allowRequest(String clientId) {\n        return true;\n    }\n}\n`,
      cpp: `#include <string>\n#include <unordered_map>\n#include <queue>\nusing namespace std;\n\nclass RateLimiter {\npublic:\n    RateLimiter(int limit, int windowSeconds) {}\n    bool allowRequest(string clientId) {\n        return true;\n    }\n};\n`
    },
    hints: [
      'Store timestamps of past requests in a deque/queue for each client.',
      'Before adding a new timestamp, purge all timestamps older than `current_time - window_seconds`.',
      'Compare remaining queue length with `limit`.'
    ],
    evaluationCriteria: [
      'Accurate rolling window timing (avoiding boundary spikes of fixed window counters)',
      'Memory cleanup for expired timestamps',
      'Thread safety considerations'
    ]
  },

  // System Design Track
  {
    id: 'sd-1',
    title: 'Architect a Scalable URL Shortener (e.g. TinyURL)',
    track: 'system-design',
    difficulty: 'Senior',
    category: 'Distributed Systems & Database Sharding',
    timeLimitMinutes: 35,
    description: `Design a high-throughput, globally distributed URL shortening service (like Bitly or TinyURL) capable of handling **100 Million daily URL redirects** and **10 Million daily URL generations**.

Outline:
1. **API Endpoints**: POST /api/shorten, GET /{shortUrl}
2. **Short ID Generation**: Base62 encoding vs Key Generation Service (KGS)
3. **Database Schema & Storage Choice**: Relational vs NoSQL trade-offs
4. **Caching Layer**: Redis cache strategies (LRU eviction, 80-20 rule)
5. **High Availability & CDN**: Global latency reduction and fault tolerance.`,
    starterCode: {
      python: `# System Architecture Blueprint Notes\n\n"""\n1. Estimation & Capacity Planning:\n   - Write QPS: ~120 writes/sec\n   - Read QPS: ~1200 reads/sec\n\n2. Key Generation Strategy:\n   - 62^7 = ~3.5 Trillion unique 7-char Base62 keys\n\n3. Database Schema:\n   - url_mapping: { short_key (PK), original_url, created_at, user_id, expiry_at }\n"""\n`,
      typescript: `// System Architecture Blueprint Notes\n// Outline your microservices, caching layer, and schema\n`,
      javascript: `// System Architecture Blueprint Notes\n`,
      java: `// System Architecture Blueprint Notes\n`,
      cpp: `// System Architecture Blueprint Notes\n`
    },
    hints: [
      'Explain read-heavy vs write-heavy architectural considerations.',
      'Discuss collision handling in hashing vs token/counter generation.',
      'Explain how Redis caching prevents database bottlenecks for viral links.'
    ],
    evaluationCriteria: [
      'Calculations of QPS, bandwidth, and storage capacity',
      'Base62 encoding and Key Generation Service mechanics',
      'Caching and database indexing strategies'
    ]
  },

  // Behavioral Track
  {
    id: 'beh-1',
    title: 'Handling a Critical Production Outage Under Pressure',
    track: 'behavioral',
    difficulty: 'Mid-Level',
    category: 'Leadership & Incident Response',
    timeLimitMinutes: 20,
    description: `Using the **STAR method (Situation, Task, Action, Result)**, describe a challenging technical situation where a critical bug or outage occurred in production.

Detail:
- **Situation**: What broke, when did it happen, and what was the customer impact?
- **Task**: What was your responsibility during the incident?
- **Action**: What concrete debugging steps and mitigation actions did you take? How did you communicate with stakeholders?
- **Result**: How was the issue resolved, what was the recovery time, and what preventative measures (post-mortem, alerts, tests) did you implement?`,
    starterCode: {
      python: `# Candidate Response Template (STAR Method)\n\n"""\n[Situation]:\n\n[Task]:\n\n[Action]:\n\n[Result]:\n"""\n`,
      typescript: `// Candidate Response Template (STAR Method)\n/*\n[Situation]:\n\n[Task]:\n\n[Action]:\n\n[Result]:\n*/\n`,
      javascript: `// Candidate Response Template (STAR Method)\n`,
      java: `// Candidate Response Template (STAR Method)\n`,
      cpp: `// Candidate Response Template (STAR Method)\n`
    },
    hints: [
      'Be specific about YOUR contributions using "I" rather than vague "we".',
      'Quantify results where possible (e.g. "reduced MTTR by 40%", "restored service in 15 minutes").',
      'Highlight blameless post-mortem insights.'
    ],
    evaluationCriteria: [
      'Structured adherence to STAR format',
      'Demonstration of composure, problem-solving, and communication',
      'Focus on long-term prevention and systemic improvement'
    ]
  }
];
