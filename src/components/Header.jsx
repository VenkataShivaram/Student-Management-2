import { useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const PAGE_META = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Overview & Analytics' },
  '/students': { title: 'Students', subtitle: 'Manage Student Records' },
  '/about': { title: 'About', subtitle: 'Application Information' },
};

function Header({ onMenuClick }) {
  const location = useLocation();
  const meta = PAGE_META[location.pathname] || { title: 'EduTrack', subtitle: '' };
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString('en-US', {
        hour: '2-digit', minute: '2-digit', hour12: true
      }));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="header">
      <div className="header-left">
        <button className="hamburger-btn" onClick={onMenuClick} aria-label="Toggle sidebar">
          ☰
        </button>
        <div className="header-breadcrumb">
          <h1 className="page-title">{meta.title}</h1>
          <span className="page-subtitle">{meta.subtitle}</span>
        </div>
      </div>
      <div className="header-right">
        <div className="header-time">{time}</div>
        <div className="header-badge">
          <span className="status-dot" />
          Live
        </div>
      </div>
    </header>
  );
}

export default Header;
