export interface Option {
  id: string;
  title: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  insight: string;
  firstStep: string;
}

export interface DetailedPlan {
  feasibilityScore: number;
  description: string;
  phases: Array<{
    name: string;
    duration: string;
    icon: string;
  }>;
  roadmap: Array<{
    task: string;
    description: string;
    week: string;
    completed?: boolean;
  }>;
  metrics: {
    costReduction?: number;
    growth?: number;
    happiness?: number;
    efficiency?: number;
  };
  risks: Array<{
    name: string;
    mitigation: string;
    level: 'Low' | 'Medium' | 'High';
  }>;
}

export interface DilemmaContext {
  description: string;
  budget: string;
  timeframe: string;
  location: string;
}

export interface HistoryItem {
  id: string;
  title: string;
  date: string;
  context: DilemmaContext;
  options: Option[];
}

export interface User {
  name: string;
  plan: string;
  avatar: string; // URL or placeholder
}

export interface SavedItem {
  id: string;
  savedAt: string;
  option: Option;
  context: DilemmaContext;
}

export interface AnalyticsEvent {
  id: string;
  timestamp: number;
  type: 'page_view' | 'action' | 'dilemma_submitted';
  label: string; // e.g. "Input Screen", "Clicked Save"
  metadata?: any;
}

export interface PageVisit {
  page: string;
  startTime: number;
  duration?: number;
}
