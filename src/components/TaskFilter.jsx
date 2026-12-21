import { PRIORITIES, PRIORITY_LABELS } from "../utils/taskUtils";
import "../styles/TaskFilter.css";

const STATUS_FILTERS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
  { value: "today", label: "Due today" },
  { value: "upcoming", label: "Upcoming" },
  { value: "overdue", label: "Overdue" }
];

const PRIORITY_FILTERS = [
  { value: "all", label: "All priorities" },
  ...PRIORITIES.map((p) => ({ value: p, label: PRIORITY_LABELS[p] }))
];

function FilterGroup({ title, options, value, onChange }) {
  return (
    <div className="filter-group" role="group" aria-label={title}>
      <span className="filter-title">{title}</span>
      {options.map((item) => (
        <button
          key={item.value}
          type="button"
          className={`filter-btn ${value === item.value ? "active" : ""}`}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function TaskFilter({
  statusFilter,
  priorityFilter,
  onStatusFilterChange,
  onPriorityFilterChange
}) {
  return (
    <div className="task-filter">
      <FilterGroup
        title="Status"
        options={STATUS_FILTERS}
        value={statusFilter}
        onChange={onStatusFilterChange}
      />
      <FilterGroup
        title="Priority"
        options={PRIORITY_FILTERS}
        value={priorityFilter}
        onChange={onPriorityFilterChange}
      />
    </div>
  );
}

export default TaskFilter;
