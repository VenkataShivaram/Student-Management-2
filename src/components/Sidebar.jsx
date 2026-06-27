import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', icon: '📊', label: 'Dashboard' },
  { to: '/students', icon: '🎓', label: 'Students' },
  { to: '/about', icon: 'ℹ️', label: 'About' },
];

function Sidebar({ isOpen, onClose, studentCount }) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <NavLink to="/dashboard" className="logo-wrapper" onClick={onClose}>
          <div className="logo-icon">🎓</div>
          <div className="logo-text">
            <span className="logo-title">EduTrack</span>
            <span className="logo-subtitle">Student Manager</span>
          </div>
        </NavLink>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Main Menu</div>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={onClose}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {item.to === '/students' && studentCount > 0 && (
              <span className="nav-badge">{studentCount}</span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar">👤</div>
          <div className="user-info">
            <div className="user-name">Administrator</div>
            <div className="user-role">System Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
