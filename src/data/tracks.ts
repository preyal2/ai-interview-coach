import { TrackId } from '../types/interview';

export interface TrackInfo {
  id: TrackId;
  title: string;
  shortDesc: string;
  description: string;
  iconName: string;
  color: string;
  gradient: string;
  topics: string[];
  recommendedRoles: string[];
}

export const INTERVIEW_TRACKS: TrackInfo[] = [
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    shortDesc: 'Master LeetCode-style algorithmic challenges, trees, graphs, and dynamic programming.',
    description: 'Simulate high-stakes coding rounds at top tech companies. Focuses on optimal time & space complexity, edge case handling, and problem breakdown.',
    iconName: 'Binary',
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
    topics: ['Arrays & Two Pointers', 'Binary Trees & Graphs', 'Dynamic Programming', 'Sliding Window', 'Heaps & Hash Tables'],
    recommendedRoles: ['Software Engineer', 'Backend Developer', 'Full Stack Developer', 'Competitive Programmer']
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    shortDesc: 'React architecture, custom hooks, DOM performance, state management & TypeScript.',
    description: 'Evaluate practical modern frontend skills including React internals, asynchronous data rendering, caching, UI state lifecycle, and CSS layout algorithms.',
    iconName: 'Layout',
    color: '#06b6d4',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    topics: ['React Hooks & Lifecycles', 'Debounce & Throttle', 'State Synchronization', 'DOM Virtualization', 'Web Performance & Core Vitals'],
    recommendedRoles: ['Frontend Engineer', 'UI/UX Developer', 'React Specialist', 'Web Platform Engineer']
  },
  {
    id: 'backend',
    title: 'Backend & Systems',
    shortDesc: 'REST/GraphQL APIs, SQL/NoSQL indexing, concurrency, middleware & caching.',
    description: 'Tackle core server-side engineering topics including rate limiting, database transactions, cache invalidation strategies, and robust error handling.',
    iconName: 'Server',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    topics: ['Rate Limiting Algorithms', 'Database Indexing & Locks', 'JWT & OAuth2 Authentication', 'Idempotency Keys', 'Asynchronous Queues'],
    recommendedRoles: ['Backend Engineer', 'API Architect', 'Cloud Services Developer', 'DevOps & SRE']
  },
  {
    id: 'system-design',
    title: 'System Design & Architecture',
    shortDesc: 'Design scalable, highly available, distributed systems for millions of requests.',
    description: 'Architect complex distributed infrastructures. Covers load balancing, distributed caching, database sharding, CAP theorem trade-offs, and microservices.',
    iconName: 'Network',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
    topics: ['High Availability & Failover', 'Distributed Caching (Redis)', 'Message Brokers (Kafka)', 'Sharding & Replication', 'API Gateway & CDN'],
    recommendedRoles: ['Senior Software Engineer', 'Staff Engineer', 'Solutions Architect', 'Tech Lead']
  },
  {
    id: 'behavioral',
    title: 'Behavioral & Leadership (STAR)',
    shortDesc: 'Demonstrate leadership, project delivery, conflict resolution, and impact.',
    description: 'Prepare for behavioral and cultural fit interviews using the STAR (Situation, Task, Action, Result) method. Receive AI critique on clarity and executive presence.',
    iconName: 'Users',
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
    topics: ['Conflict Resolution', 'Handling Ambiguity', 'Cross-Functional Collaboration', 'Delivering Under Pressure', 'Ownership & Mentorship'],
    recommendedRoles: ['All Engineering Roles', 'Engineering Manager', 'Team Lead', 'Product Engineer']
  }
];
