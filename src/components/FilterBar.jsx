// FilterBar.jsx — Filter buttons (All / Active / Done) + sort dropdown
// Props:
//   filter       — current active filter string
//   setFilter    — function to change the filter
//   sort         — current sort option
//   setSort      — function to change the sort

import React from 'react'
import './FilterBar.css'

// The three filter options we want
const FILTERS = ['all', 'active', 'completed']

function FilterBar({ filter, setFilter, sort, setSort }) {
  return (
    <div className="filter-bar">

      {/* Map over filters array to create a button for each */}
      {FILTERS.map((f) => (
        <button
          key={f}
          // Add "active" class only when this button matches the current filter
          className={`filter-btn ${filter === f ? 'active' : ''}`}
          onClick={() => setFilter(f)}
        >
          {/* Capitalize first letter for display */}
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}

      {/* Sort dropdown — pushed to the right by margin-left:auto in CSS */}
      <select
        className="sort-select"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="newest">⬇ Newest</option>
        <option value="oldest">⬆ Oldest</option>
        <option value="priority">🔴 Priority</option>
        <option value="alpha">🔤 A–Z</option>
      </select>
    </div>
  )
}

export default FilterBar
