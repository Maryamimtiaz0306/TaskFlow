import { getReminderStatus, getReminderText } from "../utils/taskUtils";
import "../styles/Reminders.css";

const GROUPS = [
  { status: "overdue", title: "Overdue" },
  { status: "today", title: "Due today" },
  { status: "upcoming", title: "Upcoming" }
];

function Reminders({ tasks }) {
  const byDate = [...tasks].sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return (
    <section className="reminders" aria-label="Reminders">
      {GROUPS.map(({ status, title }) => {
        const matches = byDate.filter((task) => getReminderStatus(task) === status);

        return (
          <div className={`reminder-group ${status}`} key={status}>
            <h2>{title} ({matches.length})</h2>
            {matches.length === 0 ? (
              <p>Nothing here.</p>
            ) : (
              <ul>
                {matches.map((task) => (
                  <li key={task.id}>
                    <span>{task.title}</span>
                    <em>{getReminderText(task)}</em>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </section>
  );
}

export default Reminders;
