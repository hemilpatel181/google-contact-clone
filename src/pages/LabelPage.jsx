import { useParams, Link } from "react-router-dom";
import Avatar from "../components/Avatar";
import { fullName } from "../utils/helper";

const LabelPage = ({ contacts }) => {
  const { name } = useParams();
  const labeledContacts = contacts.filter(c => c.label?.toLowerCase().trim() === name?.toLowerCase().trim());

  if (!labeledContacts.length) {
    return (
      <div className="empty-state">
        <span className="material-icons">bookmark</span>
        <h3>No contacts in "{name}"</h3>
      </div>
    );
  }

  return (
    <div className="page-contacts">
      <div className="contacts-toolbar">
        <h1>{name}</h1>
        <span className="label-count">{labeledContacts.length} contacts</span>
      </div>
      {labeledContacts.map(c => (
        <Link to={`/contact/${c.id}`} key={c.id} className="contact-row">
          <Avatar contact={c} />
          <div className="info">
            <div className="name">{fullName(c)}</div>
            <div className="sub">{c.email}</div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default LabelPage;
