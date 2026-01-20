import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [newTask, setNewTask] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    // Send the data up to the parent (App.jsx)
    onAdd(newTask);

    // Clear the input
    setNewTask('');
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 border-b border-slate-100 flex gap-2">
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="What needs doing?"
        className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer"
      >
        Add
      </button>
    </form>
  );
}
