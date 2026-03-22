export const IconGrid = ({ items = [] }) => {
  if (!items.length) return null;
  return (
    <section className="icons">
      {items.map((item) => (
        <div className="icon-card" key={item.label}>
          <img src={item.iconUrl} alt={item.label} />
          <span>{item.label}</span>
        </div>
      ))}
    </section>
  );
};
