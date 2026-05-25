import Avatar from "../components/Avatar";
import { fullName } from "../utils/helper";

const TrashPage = ({ trash, setTrash, contacts, setContacts }) => {
  const restoreContact = (contact) => {
    setContacts(prev => [...prev, contact]);
    setTrash(prev => prev.filter(c => c.id !== contact.id));
  };

  const deleteForever = (contactId) => {
    setTrash(prev => prev.filter(c => c.id !== contactId));
  };

  if (!trash.length) {
    return (
      <div className="empty-state">
        <span className="material-icons">delete</span>
        <h3>Trash is empty</h3>
      </div>
    );
  }

  return (
    <div className="page-contacts">
      <h1>Trash</h1>
      {trash.map(c => (
        <div key={c.id} className="contact-row">
          <Avatar contact={c} />
          <div className="info">
            <div className="name">{fullName(c)}</div>
            <div className="sub">{c.email}</div>
          </div>
          <div className="row-actions">
            <button className="icon-btn" onClick={() => restoreContact(c)} title="Restore">
              <span className="material-icons">restore</span>
            </button>
            <button className="icon-btn" onClick={() => deleteForever(c.id)} title="Delete forever">
              <span className="material-icons">delete_forever</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TrashPage;
