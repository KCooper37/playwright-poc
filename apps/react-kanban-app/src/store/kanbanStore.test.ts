import { describe, it, expect, beforeEach } from 'vitest';
import { useKanbanStore } from './kanbanStore';

describe('kanbanStore', () => {
  beforeEach(() => {
    useKanbanStore.setState({ tasks: [] });
  });

  it('should add a task', () => {
    useKanbanStore.getState().addTask({ title: 'New Task', priority: 'High', assignee: 'Alice' });
    const tasks = useKanbanStore.getState().tasks;
    expect(tasks).toHaveLength(1);
    expect(tasks[0].status).toBe('To Do');
  });

  it('should update task title', () => {
    useKanbanStore.getState().addTask({ title: 'Old Title', priority: 'Low', assignee: 'Bob' });
    const task = useKanbanStore.getState().tasks[0];
    useKanbanStore.getState().updateTaskTitle(task.id, 'New Title');
    expect(useKanbanStore.getState().tasks[0].title).toBe('New Title');
  });

  it('should move a task', () => {
    useKanbanStore.getState().addTask({ title: 'Move Me', priority: 'Low', assignee: 'Bob' });
    const task = useKanbanStore.getState().tasks[0];
    useKanbanStore.getState().moveTask(task.id, 'In Progress');
    expect(useKanbanStore.getState().tasks[0].status).toBe('In Progress');
  });
});
