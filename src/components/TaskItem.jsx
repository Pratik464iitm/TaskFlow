// TaskItem.jsx — Renders a single task card
// Props received:
//   task     — the task object { id, text, completed, priority, category, date }
//   onToggle(id) — called when user clicks the checkbox
//   onDelete(id) — called when user clicks the delete button

import React from 'react'
import './TaskItem.css'

function TaskItem({ task, onToggle, onDelete }) {
  return (
    // Add "completed" class if the task is done — this changes the card's look
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>

      {/* ---- Custom Checkbox ---- */}
      <div
        className="task-checkbox"
        onClick={() => onToggle(task.id)}    // toggle on click
        title={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        role="checkbox"
        aria-checked={task.completed}
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onToggle(task.id)}
      >
        {/* Show a checkmark only when completed */}
        {task.completed && '✓'}
      </div>

      {/* ---- Task Info (text + badges) ---- */}
      <div className="task-content">
        <p className="task-text">{task.text}</p>

        <div className="task-badges">
          {/* Priority badge — class name matches CSS (.high / .medium / .low) */}
          <span className={`badge ${task.priority}`}>
            {task.priority === 'high'   && '🔴 '}
            {task.priority === 'medium' && '🟡 '}
            {task.priority === 'low'    && '🟢 '}
            {task.priority}
          </span>

          {/* Category badge */}
          <span className="badge category">📁 {task.category}</span>
        </div>
      </div>

      {/* ---- Date Added ---- */}
      <div className="task-date">{task.date}</div>

      {/* ---- Delete Button ---- */}
      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        title="Delete task"
        aria-label="Delete task"
      >
        🗑
      </button>
    </div>
  )
}

export default TaskItem
