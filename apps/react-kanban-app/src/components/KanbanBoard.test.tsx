import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { KanbanBoard } from './KanbanBoard';
import { exportBoardToCSV } from '../utils/exportBoard';
import { useKanbanStore } from '../store/kanbanStore';

vi.mock('../utils/exportBoard', () => ({
  exportBoardToCSV: vi.fn(),
}));

describe('KanbanBoard', () => {
  it('renders all three columns', () => {
    render(<KanbanBoard />);
    expect(screen.getByTestId('kanban-column-To Do')).toBeDefined();
    expect(screen.getByTestId('kanban-column-In Progress')).toBeDefined();
    expect(screen.getByTestId('kanban-column-Done')).toBeDefined();
  });

  it('calls exportBoardToCSV with tasks when export button is clicked', () => {
    render(<KanbanBoard />);
    const exportBtn = screen.getByTestId('export-board-btn');
    fireEvent.click(exportBtn);
    
    // Check if mock was called. useKanbanStore has tasks.
    const tasks = useKanbanStore.getState().tasks;
    expect(exportBoardToCSV).toHaveBeenCalledWith(tasks);
  });

  it('opens and closes the Add Task modal', () => {
    render(<KanbanBoard />);
    const addTaskBtn = screen.getByTestId('open-add-task-btn');
    
    // Modal should not be visible initially
    expect(screen.queryByRole('dialog')).toBeNull();
    
    // Open modal
    fireEvent.click(addTaskBtn);
    expect(screen.getByRole('dialog')).toBeDefined();
    
    // Close modal
    fireEvent.click(screen.getByTestId('cancel-task-btn'));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
