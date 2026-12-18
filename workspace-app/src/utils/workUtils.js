export const STATUS_LABELS = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Done",
};

export const PRIORITY_ORDER = {
  urgent: 4,
  high: 3,
  normal: 2,
  low: 1,
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function formatDue(iso) {
  const [, month, day] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}`;
}

export function isOverdue(item, today){
    return item.status !== "done" && item.due < today;
}

export function getUniqueClients(items) {
  return [...new Set(items.map((item) => item.client))];
}

export function getAttentionItems(items, today) {
  return items
    .filter(
      (item) => item.status !== "done" &&
      (
        item.status === "blocked" ||
        isOverdue(item, today) ||
        item.priority === "urgent"
    ))
    .sort((a, b) => {
      const aBlocked = a.status === "blocked" ? 1 : 0;
      const bBlocked = b.status === "blocked" ? 1 : 0;

      if (aBlocked !== bBlocked) {
        return bBlocked - aBlocked;
      }

      const overdueDifference =
        Number(isOverdue(b, today)) - Number(isOverdue(a, today));

      if (overdueDifference !== 0) {
        return overdueDifference;
      }

      return PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority];
    });
}