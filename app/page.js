'use client';
import { useState, useEffect } from 'react';

function formatDueDate(dateStr) {
  if (!dateStr) return null;
  const due = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);
  const diff = (due - today) / (1000 * 60 * 60 * 24);

  const label = due.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  if (diff < 0) return { label, color: 'text-red-500' };
  if (diff === 0) return { label: 'Today', color: 'text-orange-500' };
  if (diff === 1) return { label: 'Tomorrow', color: 'text-yellow-600' };
  return { label, color: 'text-gray-400' };
}

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    fetch('/api/todos')
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, due_date: dueDate || null })
    });
    const newTodo = await res.json();
    setTodos([newTodo, ...todos]);
    setTitle('');
    setDueDate('');
  };

  const toggleTodo = async (todo) => {
    const res = await fetch(`/api/todos/${todo.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !todo.completed })
    });
    const updated = await res.json();
    setTodos(todos.map(t => t.id === updated.id ? updated : t));
  };

  const updateDueDate = async (todo, due_date) => {
    const res = await fetch(`/api/todos/${todo.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ due_date: due_date || null })
    });
    const updated = await res.json();
    setTodos(todos.map(t => t.id === updated.id ? updated : t));
  };

  const deleteTodo = async (id) => {
    await fetch(`/api/todos/${id}`, { method: 'DELETE' });
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <main className="max-w-xl mx-auto mt-20 p-6">
      <h1 className="text-3xl font-bold mb-6">My Todo App</h1>

      <div className="flex flex-col gap-2 mb-6">
        <div className="flex gap-2">
          <input
            className="border rounded px-3 py-2 flex-1"
            placeholder="Add a new todo..."
            value={title}
            onChange={e => setTitle(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTodo()}
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Add
          </button>
        </div>
        <input
          type="date"
          className="border rounded px-3 py-2 text-sm text-gray-600 w-fit"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
        />
      </div>

      <ul className="space-y-2">
        {todos.map(todo => {
          const due = formatDueDate(todo.due_date);
          return (
            <li key={todo.id} className="flex flex-col border rounded p-3 gap-2">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo)}
                  className="w-5 h-5 cursor-pointer"
                />
                <span className={`flex-1 ${todo.completed ? 'line-through text-gray-400' : ''}`}>
                  {todo.title}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-red-400 hover:text-red-600 text-sm"
                >
                  Delete
                </button>
              </div>
              <div className="flex items-center gap-2 pl-8">
                <span className="text-xs text-gray-400">Due:</span>
                {due && (
                  <span className={`text-xs font-medium ${due.color}`}>{due.label}</span>
                )}
                <input
                  type="date"
                  className="text-xs border rounded px-2 py-0.5 text-gray-500 ml-auto"
                  value={todo.due_date ? todo.due_date.split('T')[0] : ''}
                  onChange={e => updateDueDate(todo, e.target.value)}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
