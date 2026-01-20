import { useState, useEffect } from 'react';
import { server } from './api/gas';
import TaskForm from './components/TaskForm'; // <--- Import it here

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Initial Load
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const data = await server.getTasks();
      setTasks(data);
    } catch (e) {
      console.error('Failed to load tasks');
    }
    setLoading(false);
  };

  // The 'title' comes from the child TaskForm component
  const handleAdd = async (title) => {
    // Optimistic UI update
    const tempId = Date.now();
    const tempTask = { id: tempId, title: title, status: 'Saving...' };
    setTasks([...tasks, tempTask]);

    try {
      const created = await server.addTask({ title: title });
      // Replace temp task with real one
      setTasks(prev => prev.map(t => t.id === tempId ? created : t));
    } catch (err) {
      console.error(err);
      // Optional: Revert change on error
    }
  };

  const handleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Pending' ? 'Done' : 'Pending';
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
    await server.updateTaskStatus(id, newStatus);
  };

  const handleDelete = async (id) => {
    // In real apps, use a custom modal instead of confirm()
    if (!confirm("Delete this task?")) return;

    setTasks(tasks.filter(t => t.id !== id));
    await server.deleteTask(id);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-900">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">

        <div className="bg-blue-600 p-6">
          <h1 className="text-2xl font-bold text-white">Task Tracker v1</h1>
          <p className="text-blue-100 text-sm">Google Sheets Database</p>
        </div>

        {/* <--- Usage of the new Component */}
        <TaskForm onAdd={handleAdd} />

        <ul className="divide-y divide-slate-100">
          {loading && tasks.length === 0 && (
            <li className="p-6 text-center text-slate-400">Loading tasks...</li>
          )}

          {tasks.map((task) => (
            <li key={task.id} className="p-4 flex items-center justify-between group hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleStatus(task.id, task.status)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${task.status === 'Done'
                    ? 'bg-green-500 border-green-500'
                    : 'border-slate-300'
                    }`}
                >
                  {task.status === 'Done' && (
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
                <span className={task.status === 'Done' ? 'line-through text-slate-400' : ''}>
                  {task.title}
                </span>
              </div>

              <button
                onClick={() => handleDelete(task.id)}
                className="text-slate-300 hover:text-red-500 p-2 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
