export const PRIORITIES = ["low", "medium", "high"];

export const PRIORITY_LABELS = {
  low: "Low",
  medium: "Medium",
  high: "High"
};

// Today's date as "YYYY-MM-DD" in the user's local time zone
export function getToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// A task is overdue when it has a due date in the past and is not completed.
// ("YYYY-MM-DD" strings can be compared directly as text.)
export function isOverdue(task) {
  return Boolean(task.dueDate) && !task.completed && task.dueDate < getToday();
}

// Show a due date like "12 Dec 2026"
export function formatDate(dateString) {
  if (!dateString) return "";
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

// Make sure every saved task has all fields.
// Tasks saved by the older version (no priority / due date) are upgraded.
export function normalizeTask(task) {
  return {
    id: task.id,
    title: String(task.title ?? ""),
    completed: Boolean(task.completed),
    dueDate: typeof task.dueDate === "string" ? task.dueDate : "",
    priority: PRIORITIES.includes(task.priority) ? task.priority : "medium"
  };
}
