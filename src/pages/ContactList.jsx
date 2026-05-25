import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fullName } from "../utils/helper";
import Avatar from "../components/Avatar";

const ContactList = ({ contacts, searchQuery }) => {
  const nav = useNavigate();

  const filteredContacts = useMemo(() => {
    const s = searchQuery.toLowerCase();
    return contacts.filter(c => fullName(c).toLowerCase().includes(s) || c.email.toLowerCase().includes(s) || c.phone.includes(s));
  }, [contacts, searchQuery]);

  const groupedContacts = useMemo(() => {
    const g = {};
    [...filteredContacts].sort((a, b) => fullName(a).localeCompare(fullName(b))).forEach(c => {
      const k = c.first[0].toUpperCase();
      (g[k] = g[k] || []).push(c);
    });
    return g;
  }, [filteredContacts]);

  if (!contacts.length) return (
    <div className="empty-state">
      <span className="material-icons">people</span>
      <h3>No contacts yet</h3>
      <p>Create a new contact to get started.</p>
    </div>
  );

  if (!filteredContacts.length) return (
    <div className="empty-state">
      <span className="material-icons">search</span>
      <h3>No results for "{searchQuery}"</h3>
      <p>Try a different name, email, or phone number.</p>
    </div>
  );

  return (
    <div className="page-contacts">
      <div className="contacts-toolbar">
        <h1>Contacts</h1>
        <span style={{ fontSize: 13, color: 'var(--on-surface-variant)' }}>{filteredContacts.length} contacts</span>
        <button className="sort-btn"><span className="material-icons" style={{ fontSize: 16 }}>sort_by_alpha</span> Name</button>
      </div>
      {Object.keys(groupedContacts).sort().map(letter => (
        <div className="alpha-section" key={letter}>
          <div className="alpha-header">{letter}</div>
          {groupedContacts[letter].map(c => (
            <Link to={`/contact/${c.id}`} key={c.id} className="contact-row">
              <Avatar contact={c} />
              <div className="info">
                <div className="name">{fullName(c)}</div>
                <div className="sub">{c.email}</div>
              </div>
              <div className="row-actions">
                <button className="icon-btn" title="Email" onClick={e => e.preventDefault()}><span className="material-icons">email</span></button>
                <button className="icon-btn" title="Call" onClick={e => e.preventDefault()}><span className="material-icons">call</span></button>
                <button className="icon-btn" title="More" onClick={e => e.preventDefault()}><span className="material-icons">more_vert</span></button>
              </div>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
};

export default ContactList;
