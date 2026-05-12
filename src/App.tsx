import React, { useState } from 'react';
import { TaskProvider, useTasks } from './context/TaskContext';
import Column from './components/Column';

const Board = () => {
  const { addTask } = useTasks();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title, desc);
    setTitle('');
    setDesc('');
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <header className="max-w-7xl mx-auto mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Flow Board</h1>
          <p className="text-slate-500">Manage your project velocity</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-sm font-medium transition-all shadow-lg shadow-blue-200"
        >
          + New Task
        </button>
      </header>

      {/* New Task Modal/Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-sm w-full max-w-md shadow-2xl">
            <h2 className="text-xl font-bold mb-4">Create New Task</h2>
            <input 
              autoFocus
              className="w-full border p-2 rounded-sm mb-3 outline-blue-500" 
              placeholder="Task Title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
            <textarea 
              className="w-full border p-2 rounded-sm mb-4 outline-blue-500" 
              placeholder="Description (optional)"
              rows={3}
              value={desc}
              onChange={e => setDesc(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-slate-500">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-sm">Create Task</button>
            </div>
          </form>
        </div>
      )}

      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <Column title="ToDo" status="TODO" />
        <Column title="In_Progress" status="IN_PROGRESS" />
        <Column title="Done" status="DONE" />
      </main>
    </div>
  );
};

function App() {
  return (
    <TaskProvider>
      <Board />
    </TaskProvider>
  );
}

export default App;