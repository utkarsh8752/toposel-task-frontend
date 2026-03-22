export const AnnouncementBar = ({ text, link, isActive }) => {
  if (!isActive || !text) return null;
  return (
    <div className="announcement">
      <a href={link || '#'}>{text}</a>
    </div>
  );
};
