import { create } from 'zustand';

export type TaskStatus = 'To Do' | 'In Progress' | 'Done';
export type TaskPriority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: string;
  title: string;
  priority: TaskPriority;
  assignee: string;
  status: TaskStatus;
}

interface KanbanState {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'status'>) => void;
  updateTaskTitle: (id: string, newTitle: string) => void;
  moveTask: (id: string, newStatus: TaskStatus) => void;
}

export const useKanbanStore = create<KanbanState>((set) => ({
  tasks: [],
  addTask: (taskData) => set((state) => ({
    tasks: [...state.tasks, { ...taskData, id: crypto.randomUUID(), status: 'To Do' }]
  })),
  updateTaskTitle: (id, newTitle) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, title: newTitle } : t)
  })),
  moveTask: (id, newStatus) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, status: newStatus } : t)
  }))
}));

if (typeof window !== 'undefined') {
  (window as any).useKanbanStore = useKanbanStore;
}
