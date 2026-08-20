import React, { useState } from 'react';
import { type Task, useKanbanStore } from '../store/kanbanStore';
import './TaskCard.css';

export function TaskCard({ task }: { task: Task }) {
  const updateTaskTitle = useKanbanStore(state => state.updateTaskTitle);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('taskId', task.id);
  };

  const saveTitle = () => {
    setIsEditing(false);
    const trimmedTitle = title.trim();
    if (trimmedTitle && trimmedTitle !== task.title) {
      updateTaskTitle(task.id, trimmedTitle);
    } else {
      setTitle(task.title);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsEditing(true);
    }
  };

  return (
    <div 
      className="task-card" 
      draggable 
      onDragStart={handleDragStart}
      data-testid={`task-card-${task.id}`}
    >
      <div className="task-header">
        {isEditing ? (
          <input
            autoFocus
            className="task-title-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={saveTitle}
            onKeyDown={(e) => e.key === 'Enter' && saveTitle()}
            data-testid={`task-input-${task.id}`}
          />
        ) : (
          <span 
            className="task-title" 
            onClick={() => setIsEditing(true)}
            onKeyDown={handleKeyDown}
            role="button"
            tabIndex={0}
            data-testid={`task-title-${task.id}`}
          >
            {task.title}
          </span>
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className={`priority-badge priority-${task.priority}`} data-testid={`task-priority-${task.id}`}>
          {task.priority}
        </span>
        <span data-testid={`task-assignee-${task.id}`}>🧑💻 {task.assignee}</span>
      </div>
    </div>
  );
}
