import { Link } from "react-router-dom";

const Header = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="Header">
      <Link to="/" className="logo" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: 8, minWidth: 'calc(var(--sidebar-width) - 32px)' }}>
        <svg height="28" viewBox="0 0 75 24" xmlns="http://www.w3.org/2000/svg">
          <text y="20" fontFamily="'Google Sans',sans-serif" fontSize="18" fill="#5f6368">Contacts</text>
        </svg>
      </Link>
      <div className="search-wrap">
        
        <input className="search-input" placeholder="Search" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
      </div>
      <div className="Header-actions">
        <button className="icon-btn" title="Help"><span className="material-icons">help_outline</span></button>
        <button className="icon-btn" title="Settings"><span className="material-icons">settings</span></button>
        <button className="icon-btn" title="Apps"><span className="material-icons">apps</span></button>
        <button className="avatar-btn">HP</button>
      </div>
    </div>
  );
};

export default Header;
