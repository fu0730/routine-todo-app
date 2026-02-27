export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
  order: number;
}

export interface Todo {
  id: string;
  title: string;
  categoryId: string;
  completed: boolean;
  dueDate: string | null;
  dueTime: string | null;
  reminderEnabled: boolean;
  order: number;
  createdAt: string;
}

export interface RoutineItem {
  id: string;
  title: string;
  categoryId: string;
  startTime: string; // "HH:mm"
  durationMinutes: number;
  days: number[]; // 0=日, 1=月, ..., 6=土
  reminderEnabled: boolean;
  order: number;
}

export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const DAY_LABELS: Record<number, string> = {
  0: '日',
  1: '月',
  2: '火',
  3: '水',
  4: '木',
  5: '金',
  6: '土',
};

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'work', name: '仕事', color: '#F9A8D4', icon: '💼', order: 0 },
  { id: 'study', name: '勉強', color: '#C4B5FD', icon: '📚', order: 1 },
  { id: 'health', name: '健康', color: '#86EFAC', icon: '💪', order: 2 },
  { id: 'shopping', name: '買い物', color: '#93C5FD', icon: '🛒', order: 3 },
  { id: 'other', name: 'その他', color: '#FDBA74', icon: '📌', order: 4 },
];
