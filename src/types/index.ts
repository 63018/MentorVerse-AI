export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'No Idea';
export type LearningReason = 'Career' | 'Passion' | 'Exam' | 'Research' | 'Curiosity' | 'Personal Growth' | 'Custom';
export type StudyTime = '30 Minutes' | '1 Hour' | '2 Hours' | 'Weekend Only' | 'Custom';
export type TargetDuration = '1 Month' | '3 Months' | '6 Months' | '1 Year' | 'Flexible';
export type LearningStyle = 'Visual' | 'Step-by-step' | 'Hands-on' | 'Story-based' | 'Exam-focused' | 'Research-focused' | 'Quick' | 'Deep';

export interface DreamProfile {
  id: string;
  dream: string;
  domain: string;
  reason: LearningReason | string;
  skillLevel: SkillLevel;
  studyTime: StudyTime;
  targetDuration: TargetDuration;
  createdAt: string;
  dailyGoalMins: number;
  motivationalQuote: string;
  mode?: 'career' | 'passion' | 'exam' | 'project';
  learningStyle?: LearningStyle | string;
  budget?: string;
  language?: string;
  device?: string;
}

export type NodeStatus = 'completed' | 'current' | 'locked';

export interface RoadmapNode {
  id: string;
  phaseId: string;
  title: string;
  summary: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  status: NodeStatus;
  miniProject?: string;
  prerequisites?: string[];
  milestone?: string;
}

export interface RoadmapPhase {
  id: string;
  title: string;
  description: string;
  nodes: RoadmapNode[];
}

export interface Roadmap {
  id: string;
  dreamTitle: string;
  domain: string;
  description: string;
  totalEstimatedHours: number;
  phases: RoadmapPhase[];
  modeContext?: string;
}

export interface ConceptItem {
  title: string;
  explanation: string;
  example: string;
  pitfall?: string;
}

export interface LessonDetail {
  title: string;
  summary: string;
  visualAnalogy: string;
  memoryTrick: string;
  concepts: ConceptItem[];
  summaryKeyPoints: string[];
  practiceQuestion: {
    question: string;
    hint: string;
    sampleAnswer: string;
  };
  objective?: string;
  whyItMatters?: string;
  simpleExplanation?: string;
  professionalExplanation?: string;
  realWorldExample?: string;
  commonMistakes?: string[];
  miniProject?: string;
  estimatedStudyTime?: string;
  difficultyLevel?: string;
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'scenario' | 'reflection' | 'practical' | 'short_answer';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface ScoreBreakdown {
  technical: number;
  communication: number;
  accuracy: number;
  criticalThinking: number;
  creativity?: number;
  confidence?: number;
  practicalAbility?: number;
}

export interface AssessmentResult {
  scorePercent: number;
  breakdown: ScoreBreakdown;
  strengths: string[];
  weaknesses: string[];
  knowledgeGaps: string[];
  nextLessonSuggestion: string;
  motivation: string;
  completedAt?: string;
  revisionTopics?: string[];
  knowledgeMapUpdates?: Record<string, 'mastered' | 'improving' | 'weak'>;
}

export interface ChatMessage {
  id: string;
  sender: 'mentor' | 'user';
  text: string;
  timestamp: string;
  suggestedPrompts?: string[];
}

export interface ProjectChallenge {
  title: string;
  description: string;
  domain: string;
  difficulty: string;
  estimatedHours: number;
  steps: string[];
  deliverables: string[];
  evaluationCriteria: string[];
}

export interface ResourceItem {
  title: string;
  type: 'book' | 'doc' | 'course' | 'video' | 'paper' | 'tool' | 'community';
  url: string;
  description: string;
  skillLevel: string;
  free: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  iconName: string;
  unlockedAt?: string;
}

export interface UserProgress {
  xp: number;
  level: number;
  streakDays: number;
  streakLastUpdated: string;
  completedLessonIds: string[];
  completedProjectIds: string[];
  badges: Badge[];
  knowledgeMap: Record<string, 'mastered' | 'improving' | 'weak'>;
  timeInvestedMinutes: number;
}

export interface DailyMission {
  todayGoal: string;
  estimatedMins: number;
  focusTopic: string;
  revisionTopic: string;
  practiceTask: string;
  motivationalQuote: string;
}

export interface WeeklyReview {
  hoursStudied: number;
  topicsCompletedCount: number;
  growthPercentage: number;
  strengthsHighlight: string[];
  attentionAreas: string[];
  nextWeekGoals: string[];
  mentorSummary: string;
}

