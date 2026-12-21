import { formatDate, isOverdue } from "../utils/taskUtils";
import "../styles/ProgressOverview.css";

// Everything here is calculated from the tasks prop, so it updates
// automatically when tasks are added, edited, completed or deleted.
function ProgressOverview({ tasks, onToggle }) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  // Rounded down, so 100% appears only when every task is done
  const percent = total === 0 ? 0 : Math.floor((completed / total) * 100);

  // Unfinished high-priority tasks are listed first
  const highPriority = tasks
    .filter((task) => task.priority === "high")
    .sort((a, b) => Number(a.completed) - Number(b.completed));

  return (
    <div className="overview-grid">
      <section className="overview-panel">
        <h2>Progress</h2>
        <strong className="progress-value">{percent}%</strong>
        <div
          className="progress-track"
          role="progressbar"
          aria-label="Tasks completed"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={percent}
        >
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <p>
          {total === 0
            ? "Add a task to start tracking progress."
            : `${completed} of ${total} ${total === 1 ? "task" : "tasks"} completed`}
        </p>
      </section>

      <section className="overview-panel">
        <h2>High priority ({highPriority.length})</h2>
        {highPriority.length === 0 ? (
          <p>No high-priority tasks. Set a task to High and it appears here.</p>
        ) : (
          <ul className="high-list">
            {highPriority.map((task) => (
              <li key={task.id} className={task.completed ? "done" : ""}>
                <label>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                  />
                  <span>{task.title}</span>
                </label>
                {task.dueDate && (
                  <em className={isOverdue(task) ? "late" : ""}>
                    {isOverdue(task) ? "Overdue: " : "Due "}
                    {formatDate(task.dueDate)}
                  </em>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default ProgressOverview;
