import { Link, useNavigate, useParams } from "react-router-dom";
import { colorFor, fullName, initials } from "../utils/helper";

const ContactDetail = ({ contacts, setContacts, setTrash }) => {
  const { id } = useParams();
  const nav = useNavigate();
  const contact = contacts.find(x => x.id === parseInt(id));
  if (!contact) return <div className="empty-state"><span className="material-icons">person_off</span><h3>Contact not found</h3></div>;

  const deleteContact = () => {
    setTrash(prev => [...prev, contact]);
    setContacts(prev => prev.filter(x => x.id !== contact.id));
    nav('/');
  };

  return (
    <div className="detail-page">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
        <button className="icon-btn" onClick={() => nav(-1)} title="Back"><span className="material-icons">arrow_back</span></button>
        <div style={{ flex: 1 }}></div>
        <Link to={`/edit/${contact.id}`} className="icon-btn" title="Edit"><span className="material-icons">edit</span></Link>
        <button className="icon-btn" title="Favorite"><span className="material-icons">star_border</span></button>
        <button className="icon-btn" onClick={deleteContact} title="Delete"><span className="material-icons">delete</span></button>
        <button className="icon-btn" title="More"><span className="material-icons">more_vert</span></button>
      </div>

      <div className="detail-hero">
        <div className="avatar-lg" style={{ width: 96, height: 96, background: colorFor(contact.first), borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, color: 'white', fontFamily: "'Google Sans',sans-serif" }}>
          {initials(contact)}
        </div>
        <div className="name-area">
          <h2>{fullName(contact)}</h2>
          {contact.company && <p>{contact.company}</p>}
          <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span className="chip"><span className="material-icons" style={{ fontSize: 14 }}>person</span> {contact.label}</span>
          </div>
        </div>
      </div>

      <div className="detail-actions">
        <button className="detail-action-btn"><span className="material-icons">call</span> Call</button>
        <button className="detail-action-btn"><span className="material-icons">email</span> Email</button>
        <button className="detail-action-btn"><span className="material-icons">chat</span> Message</button>
        <button className="detail-action-btn"><span className="material-icons">videocam</span> Video</button>
        <button className="detail-action-btn"><span className="material-icons">more_horiz</span> More</button>
      </div>

      <hr style={{ borderColor: 'var(--outline)', margin: '24px 0' }} />

      <div className="detail-section">
        <div className="detail-section-title">Contact info</div>
        <div className="detail-field">
          <span className="material-icons">call</span>
          <div className="detail-field-body">
            <div className="detail-field-value">{contact.phone}</div>
            <div className="detail-field-label">{contact.label}</div>
          </div>
        </div>
        <div className="detail-field">
          <span className="material-icons">email</span>
          <div className="detail-field-body">
            <div className="detail-field-value">{contact.email}</div>
            <div className="detail-field-label">Personal</div>
          </div>
        </div>
        {contact.company && (
          <div className="detail-field">
            <span className="material-icons">business</span>
            <div className="detail-field-body">
              <div className="detail-field-value">{contact.company}</div>
              <div className="detail-field-label">Company</div>
            </div>
          </div>
        )}
      </div>

      <div className="detail-section">
        <div className="detail-section-title">Other</div>
        <div className="detail-field">
          <span className="material-icons">calendar_today</span>
          <div className="detail-field-body">
            <div className="detail-field-value">Add birthday</div>
            <div className="detail-field-label">Birthday</div>
          </div>
        </div>
        <div className="detail-field">
          <span className="material-icons">location_on</span>
          <div className="detail-field-body">
            <div className="detail-field-value">Add address</div>
            <div className="detail-field-label">Address</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetail;
