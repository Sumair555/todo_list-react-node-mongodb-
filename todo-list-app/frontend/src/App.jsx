import React, { useEffect, useMemo, useState } from 'react';
import AddTodo from './components/AddTodo.jsx';
import TodoList from './components/TodoList.jsx';

const defaultApi = 'http://localhost:5000/api';

export default function App() {
  const API_URL = useMemo(() => process.env.REACT_APP_API_URL || defaultApi, []);
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/todos`);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setTodos(data);
      setError('');
    } catch (e) {
      setError('Could not load todos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (title) => {
    const res = await fetch(`${API_URL}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    if (res.ok) {
      const t = await res.json();
      setTodos((prev) => [t, ...prev]);
    }
  };

  const toggleTodo = async (id) => {
    const res = await fetch(`${API_URL}/todos/${id}/toggle`, { method: 'PATCH' });
    if (res.ok) {
      const updated = await res.json();
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
    }
  };

  const deleteTodo = async (id) => {
    const res = await fetch(`${API_URL}/todos/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setTodos((prev) => prev.filter((t) => t._id !== id));
    }
  };

  return (
    <div className="app">
      <h1>Todo List</h1>
      <AddTodo onAdd={addTodo} />
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      )}
    </div>
  );
}
