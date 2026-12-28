
import TaskItem from "./TaskItem";
import TaskFilter from "./TaskFilter";
import "../styles/TaskList.css";

function TaskList({
  tasks,
  totalCount,
  statusFilter,
  priorityFilter,
  onStatusFilterChange,
  onPriorityFilterChange,
  onToggle,
  onDelete,
  onEdit,
  onClearFilters,
  notify
}) {

  // Empty state messages
  const renderEmptyState = () => {

    if (totalCount === 0) {
      return (
        <div className="empty-state">
          <h3>No tasks yet!</h3>
          <p>Add your first task to get started.</p>
        </div>
      );
    }

    const isFiltered = statusFilter !== "all" || priorityFilter !== "all";

    return (
      <div className="empty-state">
        <h3>No matching tasks</h3>
        <p>
          {isFiltered
            ? "No tasks match the selected filters. Try changing them."
            : "Nothing to show."}
        </p>
        {isFiltered && (
          <button className="clear-filters" onClick={onClearFilters}>
            Clear filters
          </button>
        )}
      </div>
    );
  };

  return (
    <section className="task-list-section">

      <div className="task-list-heading">
        <h2>My Tasks</h2>

        <span>
          {tasks.length} {tasks.length === 1 ? "Task" : "Tasks"}
        </span>
      </div>

      <TaskFilter
        statusFilter={statusFilter}
        priorityFilter={priorityFilter}
        onStatusFilterChange={onStatusFilterChange}
        onPriorityFilterChange={onPriorityFilterChange}
      />

      {tasks.length === 0 ? (

        renderEmptyState()

      ) : (

        <div className="task-list">

          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
              notify={notify}
            />
          ))}

        </div>

      )}

    </section>
  );
}

export default TaskList;
