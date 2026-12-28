import { useEffect } from "react";
import "../styles/Feedback.css";

function ConfirmDialog({ task, onConfirm, onCancel }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div className="dialog-backdrop" onClick={onCancel}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="confirm-title">Delete this task?</h2>
        <p>
          "<strong>{task.title}</strong>" will be removed permanently.
          This cannot be undone.
        </p>
        <div className="dialog-actions">
          <button className="dialog-cancel" onClick={onCancel} autoFocus>
            Cancel
          </button>
          <button className="dialog-delete" onClick={onConfirm}>
            Yes, delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
