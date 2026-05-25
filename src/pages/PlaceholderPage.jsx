const PlaceholderPage = ({ icon, title, desc }) => (
  <div className="empty-state">
    <span className="material-icons">{icon}</span>
    <h3>{title}</h3>
    <p>{desc}</p>
  </div>
);

export default PlaceholderPage;
