import { describe, it, expect, vi, beforeEach } from 'vitest';
import { exportBoardToCSV } from './exportBoard';

describe('exportBoardToCSV', () => {
  beforeEach(() => {
    vi.stubGlobal('URL', {
      createObjectURL: vi.fn(() => 'blob:mock-url'),
      revokeObjectURL: vi.fn(),
    });
  });

  it('exports tasks to csv format', () => {
    const tasks = [
      { id: '1', title: 'Test Task', priority: 'High', assignee: 'Alice', status: 'To Do' as const }
    ];

    const createElementSpy = vi.spyOn(document, 'createElement');
    const mockAnchor = { href: '', download: '', click: vi.fn() } as any;
    createElementSpy.mockReturnValue(mockAnchor);

    exportBoardToCSV(tasks);

    expect(createElementSpy).toHaveBeenCalledWith('a');
    expect(mockAnchor.href).toBe('blob:mock-url');
    expect(mockAnchor.download).toBe('kanban-board-export.csv');
    expect(mockAnchor.click).toHaveBeenCalled();
    expect(window.URL.revokeObjectURL).toHaveBeenCalledWith('blob:mock-url');
  });
});
