
import "../styles/TaskStats.css";

function TaskStats({ totalTasks, completedTasks, pendingTasks, overdueTasks }) {
  const stats = [
    {
      title: "Total Tasks",
      count: totalTasks,
      icon: "▤",
      color: "purple",
      description: "All your tasks"
    },
    {
      title: "Completed",
      count: completedTasks,
      icon: "✓",
      color: "green",
      description: "Successfully completed"
    },
    {
      title: "Pending",
      count: pendingTasks,
      icon: "◷",
      color: "orange",
      description: "Tasks remaining"
    },
    {
      title: "Overdue",
      count: overdueTasks,
      icon: "!",
      color: "red",
      description: "Past their due date"
    }
  ];

  return (
    <section className="stats-grid">

      {stats.map((stat) => (
        <div className="stat-card" key={stat.title}>

          <div className={`stat-icon ${stat.color}`}>
            {stat.icon}
          </div>

          <div className="stat-details">
            <p>{stat.title}</p>
            <h2>{stat.count}</h2>
            <span>{stat.description}</span>
          </div>

        </div>
      ))}

    </section>
  );
}

export default TaskStats;
