// EmptyState.jsx — Shown when the task list is empty
// This is a pure display component — no props, no state

import React from 'react'

// Inline styles (small component, no separate CSS file needed)
const styles = {
  wrapper: {
    textAlign: 'center',
    padding: '60px 20px',
    color: 'var(--text-muted)',
  },
  icon: {
    fontSize: '3rem',
    marginBottom: '16px',
    display: 'block',
    opacity: 0.5,
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize: '1.1rem',
    fontWeight: 700,
    color: 'var(--text)',
    marginBottom: '6px',
  },
  subtitle: {
    fontSize: '0.875rem',
  },
}

function EmptyState() {
  return (
    <div style={styles.wrapper}>
      <span style={styles.icon}>📋</span>
      <p style={styles.title}>No tasks here!</p>
      <p style={styles.subtitle}>Add a task above to get started.</p>
    </div>
  )
}

export default EmptyState
