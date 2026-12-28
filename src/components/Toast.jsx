import "../styles/Feedback.css";

// Success and error messages shown in the top-right corner
function Toast({ toasts, onClose }) {
  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast ${toast.type}`}
          role={toast.type === "error" ? "alert" : "status"}
        >
          <span className="toast-icon">{toast.type === "error" ? "!" : "✓"}</span>
          <p>{toast.message}</p>
          <button onClick={() => onClose(toast.id)} aria-label="Close message">
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

export default Toast;
