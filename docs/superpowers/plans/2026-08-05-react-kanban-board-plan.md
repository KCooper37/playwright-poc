# React Kanban Board Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a React-based Kanban Board SPA with drag-and-drop, inline editing, and state management, providing a rich target for complex Playwright end-to-end tests.

**Architecture:** A Vite React SPA utilizing Zustand for global state management. The UI is composed of a Board Container managing three fixed Columns, which in turn render draggable Task Cards.

**Architecture Diagram:**

```mermaid
graph TD
    subgraph "React Application"
        App[App.tsx] --> Board[KanbanBoard]
        Board --> Col1[KanbanColumn: To Do]
        Board --> Col2[KanbanColumn: In Progress]
        Board --> Col3[KanbanColumn: Done]
        Col1 --> Task1[TaskCard]
        Col2 --> Task2[TaskCard]
        Board --> Modal[AddTaskModal]
        Board --> Export[Export Utilities]
        App -.-> Store[Zustand: kanbanStore]
        Board -.-> Store
        Task1 -.-> Store
    end
```

**Tech Stack:** React 19, Vite, TypeScript, Zustand, Vitest, React Testing Library

## Global Constraints
- Target Directory: `apps/react-app/`
- All components must include `data-testid` attributes for Playwright automation.
- Styling should be minimal Vanilla CSS with a dark theme (inline or module CSS).

---

### Task 1: Setup and State Management (Zustand)

**Files:**
- Create: `apps/react-app/vite.config.ts` (Update existing)
- Create: `apps/react-app/src/store/kanbanStore.ts`
- Create: `apps/react-app/src/store/kanbanStore.test.ts`
- Modify: `apps/react-app/package.json`

**Interfaces:**
- Consumes: N/A
- Produces: `useKanbanStore`, `Task` interface

- [ ] **Step 1: Write the failing test for the store**

First, run `cd apps/react-app && npm install zustand` and `npm install -D vitest @testing-library/react jsdom @testing-library/jest-dom`.
Update `apps/react-app/vite.config.ts`:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
  }
})
```

Create `apps/react-app/src/store/kanbanStore.test.ts`:
```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { useKanbanStore } from './kanbanStore';

describe('kanbanStore', () => {
  beforeEach(() => {
    useKanbanStore.setState({ tasks: [] });
  });

  it('should add a task', () => {
    useKanbanStore.getState().addTask({ title: 'New Task', priority: 'High', assignee: 'Alice' });
    const tasks = useKanbanStore.getState().tasks;
    expect(tasks).toHaveLength(1);
    expect(tasks[0].status).toBe('To Do');
  });

  it('should update task title', () => {
    useKanbanStore.getState().addTask({ title: 'Old Title', priority: 'Low', assignee: 'Bob' });
    const task = useKanbanStore.getState().tasks[0];
    useKanbanStore.getState().updateTaskTitle(task.id, 'New Title');
    expect(useKanbanStore.getState().tasks[0].title).toBe('New Title');
  });

  it('should move a task', () => {
    useKanbanStore.getState().addTask({ title: 'Move Me', priority: 'Low', assignee: 'Bob' });
    const task = useKanbanStore.getState().tasks[0];
    useKanbanStore.getState().moveTask(task.id, 'In Progress');
    expect(useKanbanStore.getState().tasks[0].status).toBe('In Progress');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd apps/react-app && npx vitest run src/store/kanbanStore.test.ts`
Expected: FAIL with "Cannot find module './kanbanStore'"

- [ ] **Step 3: Write minimal implementation**

Create `apps/react-app/src/store/kanbanStore.ts`:
```typescript
import { create } from 'zustand';

export type TaskStatus = 'To Do' | 'In Progress' | 'Done';
export type TaskPriority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: string;
  title: string;
  priority: TaskPriority;
  assignee: string;
  status: TaskStatus;
}

interface KanbanState {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'status'>) => void;
  updateTaskTitle: (id: string, newTitle: string) => void;
  moveTask: (id: string, newStatus: TaskStatus) => void;
}

export const useKanbanStore = create<KanbanState>((set) => ({
  tasks: [],
  addTask: (taskData) => set((state) => ({
    tasks: [...state.tasks, { ...taskData, id: crypto.randomUUID(), status: 'To Do' }]
  })),
  updateTaskTitle: (id, newTitle) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, title: newTitle } : t)
  })),
  moveTask: (id, newStatus) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, status: newStatus } : t)
  }))
}));
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd apps/react-app && npx vitest run src/store/kanbanStore.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add apps/react-app/package.json apps/react-app/package-lock.json apps/react-app/vite.config.ts apps/react-app/src/store
git commit -m "feat(react): setup zustand kanban store and vitest"
```

### Task 2: Task Card Component (Inline Editing)

**Files:**
- Create: `apps/react-app/src/components/TaskCard.tsx`
- Create: `apps/react-app/src/components/TaskCard.test.tsx`
- Create: `apps/react-app/src/components/TaskCard.css`

**Interfaces:**
- Consumes: `Task`, `useKanbanStore`
- Produces: `<TaskCard task={task} />`

- [ ] **Step 1: Write the failing test**

Create `apps/react-app/src/components/TaskCard.test.tsx`:
```typescript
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
    (useKanbanStore as any).mockReturnValue(mockUpdateTitle);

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
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd apps/react-app && npx vitest run src/components/TaskCard.test.tsx`
Expected: FAIL

- [ ] **Step 3: Write minimal implementation**

Create `apps/react-app/src/components/TaskCard.css`:
```css
.task-card {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 8px;
  cursor: grab;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.task-card.dragging { opacity: 0.5; }
.task-header { display: flex; justify-content: space-between; align-items: center; }
.task-title { font-weight: bold; cursor: text; }
.task-title-input { background: transparent; border: 1px solid #00ffcc; color: white; border-radius: 4px; padding: 2px; }
.priority-badge { font-size: 0.8em; padding: 2px 6px; border-radius: 12px; background: #444; }
.priority-High { color: #ff4d4d; border: 1px solid #ff4d4d; }
.priority-Medium { color: #ffd700; border: 1px solid #ffd700; }
.priority-Low { color: #00ccff; border: 1px solid #00ccff; }
```

Create `apps/react-app/src/components/TaskCard.tsx`:
```typescript
import React, { useState } from 'react';
import { Task, useKanbanStore } from '../store/kanbanStore';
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
    if (title.trim() !== task.title) {
      updateTaskTitle(task.id, title);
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
        <span data-testid={`task-assignee-${task.id}`}>🧑‍💻 {task.assignee}</span>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd apps/react-app && npx vitest run src/components/TaskCard.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add apps/react-app/src/components
git commit -m "feat(react): add TaskCard component with inline editing"
```

### Task 3: Kanban Column & Drag-and-Drop Structure

**Files:**
- Create: `apps/react-app/src/components/KanbanColumn.tsx`
- Create: `apps/react-app/src/components/KanbanColumn.test.tsx`
- Create: `apps/react-app/src/components/KanbanColumn.css`

**Interfaces:**
- Consumes: `<TaskCard>`, `useKanbanStore`, `TaskStatus`
- Produces: `<KanbanColumn status="To Do" />`

- [ ] **Step 1: Write the failing test**

Create `apps/react-app/src/components/KanbanColumn.test.tsx`:
```typescript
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
    fireEvent.drop(column, { dataTransfer: { getData: () => '1' } });
    
    expect(mockMoveTask).toHaveBeenCalledWith('1', 'To Do');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd apps/react-app && npx vitest run src/components/KanbanColumn.test.tsx`
Expected: FAIL

- [ ] **Step 3: Write minimal implementation**

Create `apps/react-app/src/components/KanbanColumn.css`:
```css
.kanban-column {
  background: rgba(20, 20, 30, 0.8);
  border-radius: 12px;
  width: 320px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  min-height: 500px;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.column-header {
  color: white;
  margin-bottom: 16px;
  font-size: 1.2rem;
  border-bottom: 2px solid #555;
  padding-bottom: 8px;
}
.task-list {
  flex: 1;
}
```

Create `apps/react-app/src/components/KanbanColumn.tsx`:
```typescript
import React from 'react';
import { TaskStatus, useKanbanStore } from '../store/kanbanStore';
import { TaskCard } from './TaskCard';
import './KanbanColumn.css';

export function KanbanColumn({ status }: { status: TaskStatus }) {
  const tasks = useKanbanStore(state => state.tasks.filter(t => t.status === status));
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd apps/react-app && npx vitest run src/components/KanbanColumn.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add apps/react-app/src/components
git commit -m "feat(react): add KanbanColumn for drag-and-drop support"
```

### Task 4: Board Container & Export Feature

**Files:**
- Create: `apps/react-app/src/components/KanbanBoard.tsx`
- Create: `apps/react-app/src/components/KanbanBoard.test.tsx`
- Create: `apps/react-app/src/utils/exportBoard.ts`
- Modify: `apps/react-app/src/App.tsx`
- Modify: `apps/react-app/src/index.css`

**Interfaces:**
- Consumes: `<KanbanColumn>`, `useKanbanStore`
- Produces: Main application view and export functionality

- [ ] **Step 1: Write the failing test**

Create `apps/react-app/src/components/KanbanBoard.test.tsx`:
```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { KanbanBoard } from './KanbanBoard';

describe('KanbanBoard', () => {
  it('renders all three columns', () => {
    render(<KanbanBoard />);
    expect(screen.getByTestId('kanban-column-To Do')).toBeDefined();
    expect(screen.getByTestId('kanban-column-In Progress')).toBeDefined();
    expect(screen.getByTestId('kanban-column-Done')).toBeDefined();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd apps/react-app && npx vitest run src/components/KanbanBoard.test.tsx`
Expected: FAIL

- [ ] **Step 3: Write minimal implementation**

Create `apps/react-app/src/utils/exportBoard.ts`:
```typescript
import { Task } from '../store/kanbanStore';

export function exportBoardToCSV(tasks: Task[]) {
  const headers = ['ID', 'Title', 'Priority', 'Assignee', 'Status'];
  const rows = tasks.map(t => [t.id, `"${t.title}"`, t.priority, `"${t.assignee}"`, t.status].join(','));
  const csv = [headers.join(','), ...rows].join('\n');
  
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kanban-board-export.csv';
  a.click();
  window.URL.revokeObjectURL(url);
}
```

Create `apps/react-app/src/components/KanbanBoard.tsx`:
```typescript
import React, { useState } from 'react';
import { KanbanColumn } from './KanbanColumn';
import { useKanbanStore } from '../store/kanbanStore';
import { exportBoardToCSV } from '../utils/exportBoard';

export function KanbanBoard() {
  const tasks = useKanbanStore(state => state.tasks);

  return (
    <div style={{ padding: '32px', minHeight: '100vh', background: '#0f0f13' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
        <h1 style={{ color: 'white', margin: 0 }}>Kanban Board</h1>
        <button 
          onClick={() => exportBoardToCSV(tasks)}
          data-testid="export-board-btn"
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          Export to CSV
        </button>
      </header>
      <div style={{ display: 'flex', gap: '24px', overflowX: 'auto', paddingBottom: '24px' }}>
        <KanbanColumn status="To Do" />
        <KanbanColumn status="In Progress" />
        <KanbanColumn status="Done" />
      </div>
    </div>
  );
}
```

Modify `apps/react-app/src/App.tsx`:
```typescript
import { KanbanBoard } from './components/KanbanBoard'

function App() {
  return <KanbanBoard />
}

export default App
```

Modify `apps/react-app/src/index.css` to add global styles (reset):
```css
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background-color: #0f0f13;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd apps/react-app && npx vitest run src/components/KanbanBoard.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add apps/react-app/src
git commit -m "feat(react): assemble KanbanBoard and add export functionality"
```

### Task 5: Add Task Modal Overlay

**Files:**
- Create: `apps/react-app/src/components/AddTaskModal.tsx`
- Create: `apps/react-app/src/components/AddTaskModal.test.tsx`
- Modify: `apps/react-app/src/components/KanbanBoard.tsx`

**Interfaces:**
- Consumes: `useKanbanStore`
- Produces: Modal UI, triggered by Board

- [ ] **Step 1: Write the failing test**

Create `apps/react-app/src/components/AddTaskModal.test.tsx`:
```typescript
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
    (useKanbanStore as any).mockReturnValue(mockAddTask);
    const onClose = vi.fn();

    render(<AddTaskModal isOpen={true} onClose={onClose} />);
    
    fireEvent.change(screen.getByTestId('task-title-input'), { target: { value: 'New Test Task' } });
    fireEvent.change(screen.getByTestId('task-assignee-input'), { target: { value: 'John' } });
    fireEvent.click(screen.getByTestId('submit-task-btn'));

    expect(mockAddTask).toHaveBeenCalledWith({ title: 'New Test Task', assignee: 'John', priority: 'Medium' });
    expect(onClose).toHaveBeenCalled();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd apps/react-app && npx vitest run src/components/AddTaskModal.test.tsx`
Expected: FAIL

- [ ] **Step 3: Write minimal implementation**

Create `apps/react-app/src/components/AddTaskModal.tsx`:
```typescript
import React, { useState } from 'react';
import { useKanbanStore, TaskPriority } from '../store/kanbanStore';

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
    onClose();
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
      backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', 
      alignItems: 'center', justifyContent: 'center', zIndex: 1000
    }}>
      <div style={{ background: '#222', padding: '24px', borderRadius: '8px', color: 'white', width: '400px' }}>
        <h2>Add New Task</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <input 
            required data-testid="task-title-input" placeholder="Task Title"
            value={title} onChange={e => setTitle(e.target.value)}
            style={{ padding: '8px' }}
          />
          <input 
            required data-testid="task-assignee-input" placeholder="Assignee"
            value={assignee} onChange={e => setAssignee(e.target.value)}
            style={{ padding: '8px' }}
          />
          <select 
            data-testid="task-priority-select" value={priority} 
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
```

Modify `apps/react-app/src/components/KanbanBoard.tsx` (Update to include Add Task Modal):
```diff
@@ -3,18 +3,22 @@
 import { useKanbanStore } from '../store/kanbanStore';
 import { exportBoardToCSV } from '../utils/exportBoard';
+import { AddTaskModal } from './AddTaskModal';

 export function KanbanBoard() {
   const tasks = useKanbanStore(state => state.tasks);
+  const [isModalOpen, setIsModalOpen] = useState(false);

   return (
     <div style={{ padding: '32px', minHeight: '100vh', background: '#0f0f13' }}>
       <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
         <h1 style={{ color: 'white', margin: 0 }}>Kanban Board</h1>
+        <div>
+          <button onClick={() => setIsModalOpen(true)} data-testid="open-add-task-btn" style={{ padding: '8px 16px', marginRight: '8px', cursor: 'pointer' }}>Add Task</button>
           <button 
             onClick={() => exportBoardToCSV(tasks)}
             data-testid="export-board-btn"
             style={{ padding: '8px 16px', cursor: 'pointer' }}
           >
             Export to CSV
           </button>
+        </div>
       </header>
       <div style={{ display: 'flex', gap: '24px', overflowX: 'auto', paddingBottom: '24px' }}>
         <KanbanColumn status="To Do" />
         <KanbanColumn status="In Progress" />
         <KanbanColumn status="Done" />
       </div>
+      <AddTaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
     </div>
   );
 }
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd apps/react-app && npx vitest run src/components/AddTaskModal.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add apps/react-app/src/components
git commit -m "feat(react): add modal overlay for task creation"
```
