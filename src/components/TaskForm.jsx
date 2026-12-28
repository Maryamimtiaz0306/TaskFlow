import { useState } from "react";
import {
  DESCRIPTION_MAX,
  PRIORITIES,
  PRIORITY_LABELS,
  REMINDER_OPTIONS,
  TITLE_MAX,
  validateTask
} from "../utils/taskUtils";
import "../styles/TaskForm.css";
import "../styles/Feedback.css";

function TaskForm({ onAddTask, notify }) {

  const [taskTitle, setTaskTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("medium");
  const [remindDays, setRemindDays] = useState(3);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const found = validateTask({ title: taskTitle, description });
    setErrors(found);

    if (Object.keys(found).length > 0) {
      notify("error", "Task not added. Please fix the highlighted fields.");
      return;
    }

    onAddTask({
      title: taskTitle.trim(),
      description: description.trim(),
      dueDate,
      priority,
      remindDays
    });

    setTaskTitle("");
    setDescription("");
    setDueDate("");
    setPriority("medium");
    setRemindDays(3);
  };

  return (
    <section className="task-form-section">

      <div className="section-heading">
        <h2>Add New Task</h2>
        <p>Create a task, set a due date and choose its priority.</p>
      </div>

      <form onSubmit={handleSubmit} className="task-form" noValidate>

        <div className="field">
          <input
            type="text"
            className={`title-input ${errors.title ? "invalid" : ""}`}
            placeholder="What needs to be done?"
            value={taskTitle}
            onChange={(e) => {
              setTaskTitle(e.target.value);
              setErrors((prev) => ({ ...prev, title: "" }));
            }}
            aria-label="Task title"
            aria-invalid={Boolean(errors.title)}
            style={{ width: "100%" }}
          />
          {errors.title && <p className="field-error">{errors.title}</p>}
          {taskTitle.length > TITLE_MAX - 10 && (
            <p className={`char-count ${taskTitle.length > TITLE_MAX ? "over" : ""}`}>
              {taskTitle.length}/{TITLE_MAX}
            </p>
          )}
        </div>

        <div className="field">
          <textarea
            className={errors.description ? "invalid" : ""}
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setErrors((prev) => ({ ...prev, description: "" }));
            }}
            aria-label="Task description"
            aria-invalid={Boolean(errors.description)}
          />
          {errors.description && <p className="field-error">{errors.description}</p>}
          <p className={`char-count ${description.length > DESCRIPTION_MAX ? "over" : ""}`}>
            {description.length}/{DESCRIPTION_MAX}
          </p>
        </div>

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

        <select
          className="priority-select reminder-select"
          value={remindDays}
          onChange={(e) => setRemindDays(Number(e.target.value))}
          aria-label="Reminder"
        >
          {REMINDER_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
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
