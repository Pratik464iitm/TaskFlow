// App.jsx — The root component that holds ALL state and logic
//
// This is the "brain" of the app. It:
//   1. Loads tasks from localStorage on first render
//   2. Saves tasks to localStorage whenever they change
//   3. Handles adding, deleting, and toggling tasks
//   4. Passes data down to child components via props

import React, { useState, useEffect } from 'react'
import TaskInput  from './components/TaskInput.jsx'
import TaskItem   from './components/TaskItem.jsx'
import FilterBar  from './components/FilterBar.jsx'
import EmptyState from './components/EmptyState.jsx'
import './App.css'

// ─── Helper: make a unique ID for each task ───────────────────────────────
// We use Date.now() + random number so IDs are never the same
function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

// ─── Helper: format today's date as "24 Apr 2026" ────────────────────────
function today() {
  return new Date().toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  })
}

// ─── Priority weights for sorting ─────────────────────────────────────────
const PRIORITY_WEIGHT = { high: 3, medium: 2, low: 1 }

// ─── Main App Component ────────────────────────────────────────────────────
function App() {

  // ── State 1: The list of all tasks
  // We initialise from localStorage so tasks survive a page refresh
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('taskflow-tasks')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []   // if JSON parse fails, start fresh
    }
  })

  // ── State 2: Which filter tab is active — 'all' | 'active' | 'completed'
  const [filter, setFilter] = useState('all')

  // ── State 3: How to sort tasks — 'newest' | 'oldest' | 'priority' | 'alpha'
  const [sort, setSort] = useState('newest')

  // ── Effect: Save tasks to localStorage whenever `tasks` changes
  useEffect(() => {
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks))
  }, [tasks])

  // ─────────────────────────────────────────────────────────────────────────
  // HANDLERS (functions passed down as props to child components)
  // ─────────────────────────────────────────────────────────────────────────

  // Add a new task to the list
  function handleAdd(text, priority, category) {
    const newTask = {
      id:        makeId(),
      text,
      priority,
      category,
      completed: false,
      date:      today(),
      createdAt: Date.now(),  // used for sorting
    }
    // Prepend so newest task shows at top
    setTasks((prev) => [newTask, ...prev])
  }

  // Toggle a task between complete / incomplete
  function handleToggle(id) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    )
  }

  // Remove a task permanently
  function handleDelete(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  // Remove ALL completed tasks
  function handleClearCompleted() {
    setTasks((prev) => prev.filter((t) => !t.completed))
  }

  // ─────────────────────────────────────────────────────────────────────────
  // DERIVED DATA (computed from current state, no extra useState needed)
  // ─────────────────────────────────────────────────────────────────────────

  // 1. Filter tasks based on active tab
  const filtered = tasks.filter((t) => {
    if (filter === 'active')    return !t.completed
    if (filter === 'completed') return  t.completed
    return true   // 'all' — show everything
  })

  // 2. Sort the filtered tasks
  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'oldest')   return a.createdAt - b.createdAt
    if (sort === 'priority') return PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority]
    if (sort === 'alpha')    return a.text.localeCompare(b.text)
    return b.createdAt - a.createdAt   // 'newest' (default)
  })

  // 3. Stats for the header cards
  const total     = tasks.length
  const completed = tasks.filter((t) => t.completed).length
  const remaining = total - completed

  // 4. Progress percentage (avoid divide-by-zero when list is empty)
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100)

  // ─────────────────────────────────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="app">
      <div className="container">

        {/* ── Header ── */}
        <header className="header">
          <div className="logo">
            <div className="logo-icon">✦</div>
            <h1>TaskFlow</h1>
          </div>
          <p>Stay focused. Stay productive.</p>
        </header>

        {/* ── Stats Cards ── */}
        <div className="stats-row">
          <div className="stat-card total">
            <div className="stat-number">{total}</div>
            <div className="stat-label">Total</div>
          </div>
          <div className="stat-card done">
            <div className="stat-number">{completed}</div>
            <div className="stat-label">Done</div>
          </div>
          <div className="stat-card left">
            <div className="stat-number">{remaining}</div>
            <div className="stat-label">Remaining</div>
          </div>
        </div>

        {/* ── Progress Bar ── */}
        <div className="progress-wrap">
          <div className="progress-header">
            <span>Overall Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="progress-bar-bg">
            {/* width is dynamic — controlled by the `progress` value */}
            <div
              className="progress-bar-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* ── Add Task Input ── */}
        {/* We pass handleAdd as the `onAdd` prop */}
        <TaskInput onAdd={handleAdd} />

        {/* ── Filter + Sort Controls ── */}
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          sort={sort}
          setSort={setSort}
        />

        {/* ── Task List ── */}
        <div className="task-list">
          {sorted.length === 0 ? (
            // Show empty state if there's nothing to display
            <EmptyState />
          ) : (
            sorted.map((task) => (
              // Each task needs a unique `key` prop (React requirement)
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>

        {/* ── Clear Completed Button (only shown when there are completed tasks) ── */}
        {completed > 0 && (
          <button
            onClick={handleClearCompleted}
            style={{
              display:      'block',
              margin:       '20px auto 0',
              padding:      '10px 24px',
              background:   'transparent',
              border:       '1.5px solid var(--border)',
              borderRadius: '999px',
              color:        'var(--text-muted)',
              cursor:       'pointer',
              fontSize:     '0.85rem',
              fontWeight:   600,
              transition:   'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = 'var(--red)'
              e.target.style.color       = 'var(--red)'
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = 'var(--border)'
              e.target.style.color       = 'var(--text-muted)'
            }}
          >
            🗑 Clear {completed} completed task{completed !== 1 ? 's' : ''}
          </button>
        )}

      </div>
    </div>
  )
}

export default App
