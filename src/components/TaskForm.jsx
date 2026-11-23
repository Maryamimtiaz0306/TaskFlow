
import { useState } from "react";
import "../styles/TaskForm.css";

function TaskForm({ onAddTask }) {

  const [taskTitle, setTaskTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (taskTitle.trim() === "") {
      return;
    }

    onAddTask(taskTitle.trim());

    setTaskTitle("");
  };

  return (
    <section className="task-form-section">

      <div className="section-heading">
        <h2>Add New Task</h2>
        <p>Create a task and stay productive.</p>
      </div>

      <form onSubmit={handleSubmit} className="task-form">

        <input
          type="text"
          placeholder="What needs to be done?"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
        />

        <button type="submit">
          + Add Task
        </button>

      </form>

    </section>
  );
}

export default TaskForm;
