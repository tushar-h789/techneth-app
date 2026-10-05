export interface Contact {
  id: string;
  name: string;
  role: string;
  avatar: string;
  phone?: string;
  email?: string;
  location?: string;
  specialty?: string;
}

export interface AverageScore {
  value: number;
  change: string;
  rawValues?: number[];
}

export interface ChartMetric {
  id: string;
  value: string | number;
  color?: string;
  pattern?: string;
}

export interface ProgressMetric {
  id: string;
  label: string;
  value: string | number;
  progress: number;
  color: string;
  indicator?: string;
}

export interface Analytics {
  averageScore: AverageScore;
  topCharts: ChartMetric[];
  metrics: ProgressMetric[];
}

export interface Task {
  id: string;
  text: string;
  time: string;
  completed: boolean;
}

export interface Message {
  id: string;
  text: string;
  time: string;
  sender: string;
  avatar: string;
}

export interface Profile extends Contact {
  analytics: Analytics;
  tasks: Task[];
  chat: { messages: Message[] };
}

export interface DashboardData {
  activeProfile: Profile;
  contacts: {
    new: Contact[];
    favorites: Contact[];
  };
}
