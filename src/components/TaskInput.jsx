// TaskInput.jsx — The form where users type and add new tasks
// Props received from App.jsx:
//   onAdd(text, priority, category) — function to call when user submits

import React, { useState } from 'react'
import './TaskInput.css'

function TaskInput({ onAdd }) {
  // ---- Local state for the three input fields ----
  const [text, setText]         = useState('')       // task name
  const [priority, setPriority] = useState('medium') // low / medium / high
  const [category, setCategory] = useState('')       // optional label

  // Called when the user clicks "Add Task" or presses Enter
  function handleAdd() {
    const trimmed = text.trim()
    if (!trimmed) return   // don't add empty tasks

    // Pass data up to App.jsx
    onAdd(trimmed, priority, category.trim() || 'General')

    // Reset inputs back to blank
    setText('')
    setCategory('')
    setPriority('medium')
  }

  // Allow pressing Enter key inside the text field to add task
  function handleKeyDown(e) {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <section className="task-input-section">
      <h2>✦ New Task</h2>

      {/* Row 1: Task name + Add button */}
      <div className="input-row">
        <input
          className="task-input"
          type="text"
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="add-btn" onClick={handleAdd}>
          + Add
        </button>
      </div>

      {/* Row 2: Priority dropdown + Category label */}
      <div className="input-extras">
        <select
          className="priority-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="high">🔴 High Priority</option>
          <option value="medium">🟡 Medium Priority</option>
          <option value="low">🟢 Low Priority</option>
        </select>

        <input
          className="category-input"
          type="text"
          placeholder="Category (e.g. Work)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
      </div>
    </section>
  )
}

export default TaskInput
