import type { Task } from '../store/kanbanStore';

export function exportBoardToCSV(tasks: Task[]) {
  const headers = ['ID', 'Title', 'Priority', 'Assignee', 'Status'];
  const rows = tasks.map(t => [t.id, `"${t.title.replace(/"/g, '""')}"`, t.priority, `"${t.assignee.replace(/"/g, '""')}"`, t.status].join(','));
  const csv = [headers.join(','), ...rows].join('\n');
  
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kanban-board-export.csv';
  a.click();
  window.URL.revokeObjectURL(url);
}
