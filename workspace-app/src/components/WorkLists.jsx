import React from 'react'
import {CalendarDays, UserRound} from "lucide-react"
import { STATUS_LABELS, formatDue,isOverdue } from '../utils/workUtils'

const statusStyles = {
  todo: "bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300",
  in_progress: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  client_review: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
  blocked: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
  done: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
};

const priorityStyles = {
  urgent: "text-red-600 dark:text-red-400 font-semibold",
  high: "text-orange-600 dark:text-orange-400 font-medium",
  normal: "text-[var(--ink-soft)]",
  low: "text-[var(--muted)]",
};

function WorkLists({ items, today, peopleMap }) {
if (items.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--rule)] bg-[var(--surface)] px-5 py-12 text-center">
        <h3 className="font-semibold">No jobs found</h3>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  const renderOwners = (owners) =>
    owners
      .map((initials) => peopleMap[initials]?.name ?? initials)
      .join(", ");

  const renderStatus = (status) => (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {STATUS_LABELS[status] ?? status}
    </span>
  );

  const renderDue = (item) => {
    const overdue = isOverdue(item, today);

    return (
      <span
        className={
          overdue
            ? "font-medium text-red-600 dark:text-red-400"
            : "text-[var(--ink-soft)]"
        }
      >
        {formatDue(item.due)}
        {overdue && (
          <span className="ml-1 text-xs">Overdue</span>
        )}
      </span>
    );
  };

  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--surface)] md:block">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--rule)] bg-[var(--surface-muted)]">
              <tr className="text-xs uppercase tracking-wider text-[var(--muted)]">
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Job</th>
                <th className="px-4 py-3">Client / Brand</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Owners</th>
                <th className="px-4 py-3">Due</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--rule)]">
              {items.map((item) => (
                <tr
                  key={item.id}
                  className="transition-colors hover:bg-[var(--surface-hover)]"
                >
                  <td className="whitespace-nowrap px-4 py-4 font-mono text-xs text-[var(--muted)]">
                    {item.id}
                  </td>

                  <td className="min-w-56 px-4 py-4">
                    <p className={`font-medium ${item.status === "done" ? "text-[var(--muted)] line-through" : ""}`}>
                      {item.title}
                    </p>
                  </td>

                  <td className="min-w-40 px-4 py-4">
                    <p>{item.client}</p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      {item.brand}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-[var(--ink-soft)]">
                    {item.type}
                  </td>

                  <td className="px-4 py-4">
                    {renderStatus(item.status)}
                  </td>

                  <td className={`whitespace-nowrap px-4 py-4 ${priorityStyles[item.priority]}`}>
                    {item.priority}
                  </td>

                  <td className="min-w-36 px-4 py-4 text-[var(--ink-soft)]">
                    {renderOwners(item.owners)}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-sm">
                    {renderDue(item)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile cards */}
      <div className="grid gap-3 md:hidden">
        {items.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-4"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[var(--muted)]">
                {item.id}
              </span>
              {renderStatus(item.status)}
            </div>

            <h3 className={`font-medium ${item.status === "done" ? "text-[var(--muted)] line-through" : ""}`}>
              {item.title}
            </h3>

            <p className="mt-1 text-sm text-[var(--muted)]">
              {item.client} · {item.brand}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <span className="text-[var(--ink-soft)]">
                {item.type}
              </span>

              <span className={priorityStyles[item.priority]}>
                {item.priority} priority
              </span>

              <span className="flex items-center gap-1 text-[var(--ink-soft)]">
                <CalendarDays size={13} />
                {renderDue(item)}
              </span>

              <span className="flex items-center gap-1 text-[var(--ink-soft)]">
                <UserRound size={13} />
                {renderOwners(item.owners)}
              </span>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export default WorkLists