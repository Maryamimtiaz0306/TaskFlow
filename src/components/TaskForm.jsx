import { useState } from "react";
import { PRIORITIES, PRIORITY_LABELS } from "../utils/taskUtils";
import "../styles/TaskForm.css";

function TaskForm({ onAddTask }) {

  const [taskTitle, setTaskTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (taskTitle.trim() === "") {
      return;
    }

    onAddTask({
      title: taskTitle.trim(),
      dueDate,
      priority
    });

    setTaskTitle("");
    setDueDate("");
    setPriority("medium");
  };

  return (
    <section className="task-form-section">

      <div className="section-heading">
        <h2>Add New Task</h2>
        <p>Create a task, set a due date and choose its priority.</p>
      </div>

      <form onSubmit={handleSubmit} className="task-form">

        <input
          type="text"
          className="title-input"
          placeholder="What needs to be done?"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
          aria-label="Task title"
        />

        <input
          type="date"
          className="date-input"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          aria-label="Due date"
        />

        <select
          className="priority-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Priority"
        >
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {PRIORITY_LABELS[p]} priority
            </option>
          ))}
        </select>

        <button type="submit">
          + Add Task
        </button>

      </form>

    </section>
  );
}

export default TaskForm;
