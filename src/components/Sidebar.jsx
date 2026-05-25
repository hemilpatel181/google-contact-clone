import { Link, NavLink } from "react-router-dom";

const Sidebar = () => {
  const navItems = [
    { to: '/', icon: 'people', label: 'Contacts' },
    { to: '/frequent', icon: 'history', label: 'Frequently contacted' },
    { to: '/directory', icon: 'business', label: 'Directory' },
  ];
  const labelItems = [
    { to: '/label/friends', icon: 'bookmark', label: 'Friends' },
    { to: '/label/work', icon: 'work', label: 'Work' },
    { to: '/label/family', icon: 'home_heart', label: 'Family' },
  ];
  return (
    <nav className="sidebar">
      <Link to="/new" className="create-btn">
        <span className="material-icons">add</span> Create contact
      </Link>
      {navItems.map(it => (
        <NavLink key={it.to} to={it.to} end className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
          <span className="material-icons">{it.icon}</span>
          <span>{it.label}</span>
        </NavLink>
      ))}
      <hr className="nav-divider" />
      <div className="nav-section-label">Labels</div>
      {labelItems.map(it => (
        <NavLink key={it.to} to={it.to} className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
          <span className="material-icons">{it.icon}</span>
          <span>{it.label}</span>
        </NavLink>
      ))}
      <hr className="nav-divider" />
      <NavLink to="/trash" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
        <span className="material-icons">delete</span>
        <span>Trash</span>
      </NavLink>
      <NavLink to="/merge" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
        <span className="material-icons">merge_type</span>
        <span>Merge & fix</span>
      </NavLink>
      <NavLink to="/import" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
        <span className="material-icons">upload</span>
        <span>Import</span>
      </NavLink>
      <NavLink to="/export" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
        <span className="material-icons">download</span>
        <span>Export</span>
      </NavLink>
    </nav>
  );
};

export default Sidebar;
