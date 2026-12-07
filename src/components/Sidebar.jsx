
import "../styles/Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-heading">
        <span>WORKSPACE</span>
      </div>

      <nav className="sidebar-nav">

        <div className="nav-item active">
          <span className="nav-icon">▦</span>
          <span>Dashboard</span>
        </div>

        <div className="nav-item">
          <span className="nav-icon">☷</span>
          <span>My Tasks</span>
        </div>

        <div className="nav-item">
          <span className="nav-icon">✓</span>
          <span>Completed</span>
        </div>

        <div className="nav-item">
          <span className="nav-icon">⚙</span>
          <span>Settings</span>
        </div>

      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-help">
          <strong>Need help?</strong>
          <p>Stay organized and get more done.</p>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
