export const AdminCard = ({ title, children, actions }) => {
  return (
    <div className="admin-card">
      <header>
        <h3>{title}</h3>
        {actions}
      </header>
      <div className="admin-card__body">{children}</div>
    </div>
  );
};
