const features = [
  {
    icon: '📋',
    title: 'Student Records',
    text: 'Add and manage student records with roll number, name, and marks. Built-in validation ensures data integrity.',
  },
  {
    icon: '🔍',
    title: 'Search & Sort',
    text: 'Quickly find students by name or roll number. Sort by any column in ascending or descending order.',
  },
  {
    icon: '🏆',
    title: 'Grade Badges',
    text: 'Automatic grade assignment: A+ (≥90), A (≥80), B (≥70), C (≥60), D (<60) with color-coded badges.',
  },
  {
    icon: '📊',
    title: 'Analytics Dashboard',
    text: 'Real-time stats including total students, class average, top score, grade distribution, and top performers.',
  },
  {
    icon: '💾',
    title: 'Persistent Storage',
    text: 'Data is automatically saved to localStorage, so your records persist across browser sessions.',
  },
  {
    icon: '📱',
    title: 'Responsive Design',
    text: 'Fully mobile-responsive with a collapsible sidebar, optimized for desktop, tablet, and mobile devices.',
  },
];

function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <div className="about-hero">
        <div className="about-app-icon">🎓</div>
        <h2 className="about-app-name">EduTrack</h2>
        <span className="about-app-version">v1.0.0</span>
        <p className="about-description">
          A modern, feature-rich Student Management System built with React and Vite.
          Track student performance, visualize analytics, and manage records with ease —
          all in a beautiful dark-themed interface.
        </p>
      </div>

      {/* Features */}
      <div className="about-features">
        {features.map((f, i) => (
          <div key={i} className="feature-card">
            <div className="feature-icon">{f.icon}</div>
            <div className="feature-title">{f.title}</div>
            <p className="feature-text">{f.text}</p>
          </div>
        ))}
      </div>

      {/* Tech Stack */}
      <div className="about-tech">
        <div className="card-title">🛠 Tech Stack</div>
        <div className="tech-stack">
          <span className="tech-pill react">⚛️ React 19</span>
          <span className="tech-pill router">🔗 React Router DOM</span>
          <span className="tech-pill vite">⚡ Vite</span>
          <span className="tech-pill css">🎨 Plain CSS</span>
          <span className="tech-pill storage">💾 localStorage</span>
        </div>
      </div>
    </div>
  );
}

export default About;
