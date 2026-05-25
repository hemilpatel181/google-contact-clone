import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { colorFor } from "../utils/helper";
import ContactInput from "../components/ContactInput";

const ContactForm = ({ contacts, setContacts, edit }) => {
  const nav = useNavigate();
  const { id } = useParams();
  const existingContact = edit ? contacts.find(c => c.id === parseInt(id)) : null;
  const [formData, setFormData] = useState(existingContact || { first: '', last: '', email: '', phone: '', company: '', label: 'Mobile' });

  const handleChange = e => setFormData(f => ({ ...f, [e.target.name]: e.target.value }));

  const saveContact = () => {
    if (!formData.first.trim()) return alert('First name is required');
    if (edit) {
      setContacts(cs => cs.map(c => c.id === parseInt(id) ? { ...formData, id: parseInt(id) } : c));
      nav(`/contact/${id}`);
    } else {
      const newContact = { ...formData, id: Date.now() };
      setContacts(cs => [...cs, newContact]);
      nav('/');
    }
  };

  return (
    <div className="form-page">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
        <button className="icon-btn" onClick={() => nav(-1)}><span className="material-icons">arrow_back</span></button>
        <h2 style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 24, fontWeight: 400, margin: 0 }}>{edit ? 'Edit contact' : 'Create contact'}</h2>
      </div>

      <div className="form-avatar-wrap">
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: formData.first ? colorFor(formData.first) : '#9aa0a6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, color: 'white', fontFamily: "'Google Sans',sans-serif" }}>
          {formData.first ? (formData.first[0] + (formData.last[0] || '')).toUpperCase() : <span className="material-icons" style={{ fontSize: 36 }}>person</span>}
        </div>
        <button className="btn-cancel" style={{ fontSize: 13 }}><span className="material-icons" style={{ fontSize: 14 }}>photo_camera</span> Add photo</button>
      </div>

      <div className="field-row">
        <span className="material-icons" style={{ fontSize: 20, color: 'var(--on-surface-variant)', marginTop: 22 }}>person</span>
        <div className="field-group">
          <ContactInput label="First name" name="first" val={formData.first} onChange={handleChange} />
          <ContactInput label="Last name" name="last" val={formData.last} onChange={handleChange} />
        </div>
      </div>

      <div className="field-row">
        <span className="material-icons" style={{ fontSize: 20, color: 'var(--on-surface-variant)', marginTop: 22 }}>work</span>
        <div className="field-group">
          <ContactInput label="Company" name="company" val={formData.company} onChange={handleChange} />
        </div>
      </div>

      <hr className="form-divider" />

      <div className="field-row">
        <span className="material-icons" style={{ fontSize: 20, color: 'var(--on-surface-variant)', marginTop: 22 }}>call</span>
        <div className="field-group">
          <ContactInput label="Phone" name="phone" val={formData.phone} onChange={handleChange} type="tel" />
          <div className="google-input-wrap" style={{ maxWidth: 130 }}>
            <select
              className="google-input"
              name="label"
              value={formData.label}
              onChange={handleChange}
            >
              <option value="">Select Label</option>
              <option value="friends">Friends</option>
              <option value="family">Family</option>
              <option value="work">Work</option>
            </select>
            <label className="google-label" style={{ top: 4, fontSize: 11 }}>Label</label>
          </div>
        </div>
      </div>

      <div className="field-row">
        <span className="material-icons" style={{ fontSize: 20, color: 'var(--on-surface-variant)', marginTop: 22 }}>email</span>
        <div className="field-group">
          <ContactInput label="Email" name="email" val={formData.email} onChange={handleChange} type="email" />
        </div>
      </div>

      <button className="btn-cancel" style={{ fontSize: 13, marginLeft: 32, marginTop: 4 }}>
        <span className="material-icons" style={{ fontSize: 14 }}>add</span> Add field
      </button>

      <div className="form-actions">
        <button className="btn-cancel" onClick={() => nav(-1)}>Cancel</button>
        <button className="btn-save" onClick={saveContact}>Save</button>
      </div>
    </div>
  );
};

export default ContactForm;
