import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AddTaskModal } from './AddTaskModal';
import { useKanbanStore } from '../store/kanbanStore';

vi.mock('../store/kanbanStore', () => ({
  useKanbanStore: vi.fn()
}));

describe('AddTaskModal', () => {
  it('calls addTask on submit', () => {
    const mockAddTask = vi.fn();
    (useKanbanStore as any).mockImplementation((selector: any) => selector({ addTask: mockAddTask }));
    const onClose = vi.fn();

    render(<AddTaskModal isOpen={true} onClose={onClose} />);
    
    fireEvent.change(screen.getByTestId('task-title-input'), { target: { value: 'New Test Task' } });
    fireEvent.change(screen.getByTestId('task-assignee-input'), { target: { value: 'John' } });
    fireEvent.click(screen.getByTestId('submit-task-btn'));

    expect(mockAddTask).toHaveBeenCalledWith({ title: 'New Test Task', assignee: 'John', priority: 'Medium' });
    expect(onClose).toHaveBeenCalled();
  });
});
