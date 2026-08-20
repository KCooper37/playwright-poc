import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { KanbanColumn } from './KanbanColumn';
import { useKanbanStore } from '../store/kanbanStore';

vi.mock('../store/kanbanStore', () => ({
  useKanbanStore: vi.fn()
}));

describe('KanbanColumn', () => {
  it('renders tasks and handles drops', () => {
    const mockMoveTask = vi.fn();
    (useKanbanStore as any).mockImplementation((selector: any) => {
      const state = {
        tasks: [{ id: '1', title: 'Task 1', priority: 'High', assignee: 'A', status: 'To Do' }],
        moveTask: mockMoveTask
      };
      return selector(state);
    });

    render(<KanbanColumn status="To Do" />);
    expect(screen.getByText('Task 1')).toBeDefined();

    const column = screen.getByTestId('kanban-column-To Do');
    fireEvent.drop(column, { dataTransfer: { getData: (key: string) => key === 'taskId' ? '1' : '' } });
    
    expect(mockMoveTask).toHaveBeenCalledWith('1', 'To Do');
  });
});
