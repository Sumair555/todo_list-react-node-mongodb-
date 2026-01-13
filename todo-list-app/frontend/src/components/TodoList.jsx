import React from 'react';
import TodoItem from './TodoItem.jsx';

export default function TodoList({ todos, onToggle, onDelete }) {
  if (!todos.length) return <p>No todos yet. Add one!</p>;
  return (
    <ul className="todo-list">
      {todos.map((t) => (
        <TodoItem key={t._id} todo={t} onToggle={onToggle} onDelete={onDelete} />)
      )}
    </ul>
  );
}
