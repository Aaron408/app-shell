export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TaskCategory {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface TaskFilter {
  category?: string;
  priority?: Task['priority'];
  completed?: boolean;
  search?: string;
}