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

// How many days before the due date a reminder starts (-1 = reminder off)
export const REMINDER_OPTIONS = [
  { value: -1, label: "No early reminder" },
  { value: 1, label: "Remind 1 day before" },
  { value: 3, label: "Remind 3 days before" },
  { value: 7, label: "Remind 7 days before" }
];

const DEFAULT_REMINDER = 3;

// Whole days between two "YYYY-MM-DD" strings (UTC avoids clock changes)
export function daysBetween(from, to) {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86400000);
}

// "overdue", "today", "upcoming" or "" (nothing to remind about)
export function getReminderStatus(task, today = getToday()) {
  if (!task.dueDate || task.completed) return "";
  const days = daysBetween(today, task.dueDate);
  if (days < 0) return "overdue";
  if (days === 0) return "today";
  return days <= task.remindDays ? "upcoming" : "";
}

export function getReminderText(task, today = getToday()) {
  const status = getReminderStatus(task, today);
  if (!status) return "";
  if (status === "today") return "Due today";
  const days = Math.abs(daysBetween(today, task.dueDate));
  const unit = days === 1 ? "day" : "days";
  return status === "overdue" ? `Overdue by ${days} ${unit}` : `Due in ${days} ${unit}`;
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
    description: String(task.description ?? ""),
    completed: Boolean(task.completed),
    dueDate: typeof task.dueDate === "string" ? task.dueDate : "",
    priority: PRIORITIES.includes(task.priority) ? task.priority : "medium",
    remindDays: REMINDER_OPTIONS.some((o) => o.value === task.remindDays)
      ? task.remindDays
      : DEFAULT_REMINDER
  };
}

export const TITLE_MIN = 3;
export const TITLE_MAX = 60;
export const DESCRIPTION_MIN = 5;
export const DESCRIPTION_MAX = 200;

// Returns an object of error messages; an empty object means the task is valid.
// Title: required, 3-60 characters. Description: optional, 5-200 characters.
export function validateTask({ title = "", description = "" }) {
  const errors = {};
  const cleanTitle = title.trim();
  const cleanDescription = description.trim();

  if (cleanTitle === "") {
    errors.title = "Task title is required.";
  } else if (cleanTitle.length < TITLE_MIN) {
    errors.title = `Title must be at least ${TITLE_MIN} characters.`;
  } else if (cleanTitle.length > TITLE_MAX) {
    errors.title = `Title must be ${TITLE_MAX} characters or fewer.`;
  }

  if (cleanDescription !== "" && cleanDescription.length < DESCRIPTION_MIN) {
    errors.description = `Description must be at least ${DESCRIPTION_MIN} characters, or leave it empty.`;
  } else if (cleanDescription.length > DESCRIPTION_MAX) {
    errors.description = `Description must be ${DESCRIPTION_MAX} characters or fewer.`;
  }

  return errors;
}
