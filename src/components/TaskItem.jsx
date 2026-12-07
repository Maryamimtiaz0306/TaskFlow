
import { useState } from "react";
import {
  PRIORITIES,
  PRIORITY_LABELS,
  formatDate,
  isOverdue
} from "../utils/taskUtils";

function TaskItem({ task, onToggle, onDelete, onEdit }) {

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDate, setEditDate] = useState(task.dueDate);
  const [editPriority, setEditPriority] = useState(task.priority);

  const overdue = isOverdue(task);

  // Start editing
  const startEditing = () => {
    setEditTitle(task.title);
    setEditDate(task.dueDate);
    setEditPriority(task.priority);
    setIsEditing(true);
  };

  // Cancel editing
  const cancelEditing = () => {
    setIsEditing(false);
  };

  // Save edited task
  const saveEdit = () => {
    const trimmed = editTitle.trim();

    if (trimmed === "") {
      return;
    }

    onEdit(task.id, {
      title: trimmed,
      dueDate: editDate,
      priority: editPriority
    });
    setIsEditing(false);
  };

  // Keyboard controls
  const handleKeyDown = (e) => {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") cancelEditing();
  };

  return (
    <div
      className={`task-item priority-${task.priority} ${
        task.completed ? "completed" : ""
      } ${overdue ? "overdue" : ""}`}
    >

      {isEditing ? (

        <div className="edit-fields" onKeyDown={handleKeyDown}>
          <input
            className="edit-input"
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            autoFocus
            aria-label="Edit task title"
          />
          <input
            className="edit-date"
            type="date"
            value={editDate}
            onChange={(e) => setEditDate(e.target.value)}
            aria-label="Edit due date"
          />
          <select
            className="edit-priority"
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value)}
            aria-label="Edit priority"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {PRIORITY_LABELS[p]}
              </option>
            ))}
          </select>
        </div>

      ) : (

        <label className="task-content">

          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />

          <div className="task-text">
            <span className="task-title">{task.title}</span>

            <div className="task-meta">
              <em className={`priority-badge ${task.priority}`}>
                {PRIORITY_LABELS[task.priority]}
              </em>

              <em className={`status-badge ${task.completed ? "done" : "pending"}`}>
                {task.completed ? "Completed" : "Pending"}
              </em>

              {task.dueDate && (
                <em className={`due-date ${overdue ? "overdue-text" : ""}`}>
                  Due {formatDate(task.dueDate)}
                </em>
              )}

              {overdue && (
                <em className="overdue-badge">Overdue</em>
              )}
            </div>
          </div>
        </label>

      )}

      <div className="task-actions">

        {isEditing ? (
          <>
            <button
              className="save-btn"
              onClick={saveEdit}
            >
              Save
            </button>

            <button
              className="cancel-btn"
              onClick={cancelEditing}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              className="edit-btn"
              onClick={startEditing}
              aria-label="Edit task"
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => onDelete(task.id)}
              aria-label="Delete task"
            >
              Delete
            </button>
          </>
        )}

      </div>

    </div>
  );
}

export default TaskItem;
