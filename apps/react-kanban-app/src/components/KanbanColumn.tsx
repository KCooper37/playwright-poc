import React from 'react';
import { type TaskStatus, useKanbanStore } from '../store/kanbanStore';
import { TaskCard } from './TaskCard';
import './KanbanColumn.css';

export function KanbanColumn({ status }: { status: TaskStatus }) {
  const allTasks = useKanbanStore(state => state.tasks);
  const tasks = allTasks.filter(t => t.status === status);
  const moveTask = useKanbanStore(state => state.moveTask);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) moveTask(taskId, status);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // necessary to allow dropping
  };

  return (
    <div 
      className="kanban-column" 
      onDrop={handleDrop} 
      onDragOver={handleDragOver}
      data-testid={`kanban-column-${status}`}
    >
      <div className="column-header" data-testid={`column-header-${status}`}>
        {status} ({tasks.length})
      </div>
      <div className="task-list">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
