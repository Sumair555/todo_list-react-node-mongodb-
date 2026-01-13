import React from 'react';

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? 'done' : ''}`}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo._id)}
        />
        <span>{todo.title}</span>
      </label>
      <button className="danger" onClick={() => onDelete(todo._id)}>
        Delete
      </button>
    </li>
  );
}
