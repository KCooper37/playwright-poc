import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskCard } from './TaskCard';
import { useKanbanStore } from '../store/kanbanStore';

vi.mock('../store/kanbanStore', () => ({
  useKanbanStore: vi.fn()
}));

describe('TaskCard', () => {
  it('renders task details and supports inline editing', () => {
    const mockUpdateTitle = vi.fn();
    (useKanbanStore as any).mockImplementation((selector: any) => selector({ updateTaskTitle: mockUpdateTitle }));

    const task = { id: '1', title: 'Test Task', priority: 'High' as any, assignee: 'Bob', status: 'To Do' as any };
    render(<TaskCard task={task} />);
    
    expect(screen.getByText('Test Task')).toBeDefined();
    
    // Test inline edit
    fireEvent.click(screen.getByText('Test Task'));
    const input = screen.getByDisplayValue('Test Task');
    fireEvent.change(input, { target: { value: 'Updated Task' } });
    fireEvent.blur(input);
    
    expect(mockUpdateTitle).toHaveBeenCalledWith('1', 'Updated Task');
  });

  it('handles drag start', () => {
    const task = { id: '1', title: 'Test Task', priority: 'High' as any, assignee: 'Bob', status: 'To Do' as any };
    render(<TaskCard task={task} />);
    const card = screen.getByTestId('task-card-1');
    const mockSetData = vi.fn();
    fireEvent.dragStart(card, { dataTransfer: { setData: mockSetData } });
    expect(mockSetData).toHaveBeenCalledWith('taskId', '1');
  });

  it('supports keyboard navigation to edit and save', () => {
    const mockUpdateTitle = vi.fn();
    (useKanbanStore as any).mockImplementation((selector: any) => selector({ updateTaskTitle: mockUpdateTitle }));

    const task = { id: '2', title: 'Keyboard Task', priority: 'Low' as any, assignee: 'Alice', status: 'To Do' as any };
    render(<TaskCard task={task} />);
    
    const titleSpan = screen.getByText('Keyboard Task');
    fireEvent.keyDown(titleSpan, { key: 'Enter' });
    
    const input = screen.getByDisplayValue('Keyboard Task');
    fireEvent.change(input, { target: { value: 'Keyboard Saved' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(mockUpdateTitle).toHaveBeenCalledWith('2', 'Keyboard Saved');
  });

  it('reverts title if blank or unchanged', () => {
    const mockUpdateTitle = vi.fn();
    (useKanbanStore as any).mockImplementation((selector: any) => selector({ updateTaskTitle: mockUpdateTitle }));

    const task = { id: '3', title: 'Same Task', priority: 'Low' as any, assignee: 'Alice', status: 'To Do' as any };
    render(<TaskCard task={task} />);
    
    fireEvent.click(screen.getByText('Same Task'));
    const input = screen.getByDisplayValue('Same Task');
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.blur(input);

    expect(mockUpdateTitle).not.toHaveBeenCalled();
    expect(screen.getByText('Same Task')).toBeDefined();
  });
});
