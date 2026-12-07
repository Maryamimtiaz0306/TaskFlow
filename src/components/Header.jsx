import "../styles/Header.css";
function Header() {
  return (
    <header className="app-header">

      <div className="header-brand">
        <div className="brand-icon">
          T
        </div>

        <div className="brand-info">
          <h2>TaskFlow</h2>
          <span>Manage your productivity</span>
        </div>
      </div>

      <div className="header-right">
        <div className="header-date">
          <span>Workspace</span>
          <strong>My Tasks</strong>
        </div>

        <div className="user-profile">
          <div className="user-avatar">
            U
          </div>

          <div className="user-info">
            <strong>My Account</strong>
            <span>Workspace Member</span>
          </div>
        </div>
      </div>

    </header>
  );
}

export default Header;
