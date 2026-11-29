export type TaskPriority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: number;
  title: string;
  notes: string;
  priority: TaskPriority;
  completed: boolean;
  createdAt: string;
}

export interface NewTaskInput {
  title: string;
  notes: string;
  priority: TaskPriority;
}