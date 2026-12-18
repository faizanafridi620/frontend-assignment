import React from 'react'
import { Search,SlidersHorizontal, X } from "lucide-react"

function WorkFilters({ status, setStatus, priority, setPriority, onReset }) {
    const hasFilter = status || priority
  return (
    <div className="mb-5 flex flex-wrap items-center gap-3">
      <span className="flex items-center gap-2 text-sm text-[var(--muted)]">
        <SlidersHorizontal size={16} />
        Filter by
      </span>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="filter-select"
      >
        <option value="">All statuses</option>
        <option value="todo">To do</option>
        <option value="in_progress">In progress</option>
        <option value="client_review">Client review</option>
        <option value="blocked">Blocked</option>
        <option value="done">Done</option>
      </select>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="filter-select"
      >
        <option value="">All priorities</option>
        <option value="urgent">Urgent</option>
        <option value="high">High</option>
        <option value="normal">Normal</option>
        <option value="low">Low</option>
      </select>

      {hasFilter && (
        <button
          type="button"
          onClick={onReset}
          className="text-sm text-[var(--muted)] hover:text-[var(--ink)]"
        >
          Reset filters
        </button>
      )}
    </div>
  )
}

export default WorkFilters