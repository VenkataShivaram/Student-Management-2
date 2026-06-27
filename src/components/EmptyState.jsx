function EmptyState({ icon, title, subtitle, action }) {
  return (
    <div className="empty-state">
      <span className="empty-icon">{icon}</span>
      <h3 className="empty-title">{title}</h3>
      <p className="empty-subtitle">{subtitle}</p>
      {action && action}
    </div>
  );
}

export default EmptyState;
