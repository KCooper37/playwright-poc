import React, { useState } from 'react';
import { useKanbanStore, type TaskPriority } from '../store/kanbanStore';

export function AddTaskModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const addTask = useKanbanStore(state => state.addTask);
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('Medium');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTask({ title, assignee, priority });
    setTitle('');
    setAssignee('');
    setPriority('Medium');
    onClose();
  };

  return (
    <div 
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
        backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', 
        alignItems: 'center', justifyContent: 'center', zIndex: 1000
      }}
      onClick={onClose}
    >
      <div 
        style={{ background: '#222', padding: '24px', borderRadius: '8px', color: 'white', width: '400px' }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <h2 id="modal-title">Add New Task</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <input 
            required data-testid="task-title-input" placeholder="Task Title"
            aria-label="Task Title"
            value={title} onChange={e => setTitle(e.target.value)}
            style={{ padding: '8px' }}
          />
          <input 
            required data-testid="task-assignee-input" placeholder="Assignee"
            aria-label="Assignee"
            value={assignee} onChange={e => setAssignee(e.target.value)}
            style={{ padding: '8px' }}
          />
          <select 
            data-testid="task-priority-select" value={priority} 
            aria-label="Task Priority"
            onChange={e => setPriority(e.target.value as TaskPriority)}
            style={{ padding: '8px' }}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
            <button type="button" onClick={onClose} data-testid="cancel-task-btn">Cancel</button>
            <button type="submit" data-testid="submit-task-btn">Add Task</button>
          </div>
        </form>
      </div>
    </div>
  );
}
