import React from "react";
import { AlertCircle, CalendarDays, Clock, CheckCircle2 } from "lucide-react";
import { isOverdue } from "../utils/workUtils";

const SummaryCards = ({ items, today }) => {
  const attentionCount = items.filter(
    (item) => item.status === "blocked" || isOverdue(item, today),
  ).length;

  const todayCount = items.filter(
    (item) => item.due === today && item.status !== "done",
  ).length;
  const progressCount = items.filter(
    (item) => item.status === "in_progress",
  ).length;
  const completeCount = items.filter((item) => item.status === "done").length;

  const cards = [
    {
      title: "Needs attention",
      count: attentionCount,
      description: "Blocked or overdue",
      icon: AlertCircle,
    },
    {
      title: "Due today",
      count: todayCount,
      description: "Jobs due today",
      icon: CalendarDays,
    },
    {
      title: "In progress",
      count: progressCount,
      description: "Currently active",
      icon: Clock,
    },
    {
      title: "Completed",
      count: completeCount,
      description: "Finished jobs",
      icon: CheckCircle2,
    },
  ];
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <article key={card.title} className="summary-card">
            <div className="flex items-center justify-between">
              <p className="card-label">{card.title}</p>

              <Icon size={19} className="text-[var(--muted)]" />
            </div>

            <strong>{card.count}</strong>

            <p className="card-description">{card.description}</p>
          </article>
        );
      })}
    </section>
  );
};

export default SummaryCards;
