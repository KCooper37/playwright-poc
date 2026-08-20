import { useState } from 'react';
import { KanbanColumn } from './KanbanColumn';
import { useKanbanStore } from '../store/kanbanStore';
import { exportBoardToCSV } from '../utils/exportBoard';
import { AddTaskModal } from './AddTaskModal';

export function KanbanBoard() {
  const tasks = useKanbanStore(state => state.tasks);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main style={{ padding: '32px', minHeight: '100vh', background: '#0f0f13' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
        <h1 style={{ color: 'white', margin: 0 }}>Kanban Board</h1>
        <div>
          <button onClick={() => setIsModalOpen(true)} data-testid="open-add-task-btn" style={{ padding: '8px 16px', marginRight: '8px', cursor: 'pointer' }}>Add Task</button>
          <button 
            onClick={() => exportBoardToCSV(tasks)}
            data-testid="export-board-btn"
            style={{ padding: '8px 16px', cursor: 'pointer' }}
          >
            Export to CSV
          </button>
        </div>
      </header>
      <div style={{ display: 'flex', gap: '24px', overflowX: 'auto', paddingBottom: '24px' }}>
        <KanbanColumn status="To Do" />
        <KanbanColumn status="In Progress" />
        <KanbanColumn status="Done" />
      </div>
      <AddTaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}
