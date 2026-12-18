import React from 'react'
import { AlertTriangle, CalendarDays, CircleDot, UserRound} from "lucide-react"
import {STATUS_LABELS, formatDue, isOverdue, getAttentionItems} from "../utils/workUtils"

function AttentionSection({items, today, peopleMap}) {
    const attentionItems = getAttentionItems(items, today)

  return (
     <section className="mt-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="eyebrow">Priority queue</p>
          <h2 className="text-xl font-semibold">
            Needs attention
          </h2>
          <p className="text-sm text-[var(--muted)] mt-1">
            Blocked, overdue, or urgent work
          </p>
        </div>

        <span className="rounded-full bg-[var(--surface)] px-3 py-1 text-sm">
          {attentionItems.length} jobs
        </span>
      </div>

      {attentionItems.length === 0 ? (
        <div className="rounded-xl border border-[var(--rule)] p-6 text-center">
          <p className="font-medium">All clear!</p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            No blocked, overdue, or urgent unfinished jobs.
          </p>
        </div>
      ) : (
        <div className="grid gap-3">
          {attentionItems.map((item) => {
            const overdue = isOverdue(item, today);

            return (
              <article
                key={item.id}
                className="rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-4"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="text-xs text-[var(--muted)]">
                        {item.id}
                      </span>

                      {item.status === "blocked" && (
                        <span className="status-blocked">
                          <AlertTriangle size={12} />
                          Blocked
                        </span>
                      )}

                      {overdue && (
                        <span className="text-xs font-medium text-red-600">
                          Overdue
                        </span>
                      )}

                      {item.priority === "urgent" && (
                        <span className="text-xs font-semibold text-red-600">
                          Urgent
                        </span>
                      )}
                    </div>

                    <h3 className="font-medium">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {item.client} · {item.brand} · {item.type}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm sm:shrink-0">
                    <span className="flex items-center gap-1.5 text-[var(--muted)]">
                      <CircleDot size={14} />
                      {STATUS_LABELS[item.status]}
                    </span>

                    <span className="flex items-center gap-1.5 text-[var(--muted)]">
                      <CalendarDays size={14} />
                      {overdue ? "Due " : "Due "}
                      {formatDue(item.due)}
                    </span>

                    <span className="flex items-center gap-1.5 text-[var(--muted)]">
                      <UserRound size={14} />
                      {item.owners
                        .map((initials) =>
                          peopleMap[initials]?.name ?? initials
                        )
                        .join(", ")}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  )
}

export default AttentionSection