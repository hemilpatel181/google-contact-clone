import React, { useState, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import ContactList from './pages/ContactList';
import Sidebar from './components/Sidebar';
import ContactDetail from './pages/ContactDetail';
import ContactForm from './pages/ContactForm';
import PlaceholderPage from './pages/PlaceholderPage';
import LabelPage from './pages/LabelPage';
import TrashPage from './pages/TrashPage';

const contactStorage = 'contactState';
const loadState = () => {
  const saved = localStorage.getItem(contactStorage);
  if (!saved) return { contacts: [], trash: [] };
  const parsed = JSON.parse(saved);
  return { contacts: parsed.contacts || [], trash: parsed.trash || [] };
};

const saveState = (contacts, trash) => {
  localStorage.setItem(contactStorage, JSON.stringify({ contacts, trash }));
};

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const initial = loadState();
  const [contacts, setContacts] = useState(initial.contacts);
  const [trash, setTrash] = useState(initial.trash);

  useEffect(() => {
    saveState(contacts, trash);
  }, [contacts, trash]);

  return (
    <>
      <BrowserRouter>
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <div className="app-layout">
          <Sidebar />
          <main className="main">
            <Routes>
              <Route path="/" element={<ContactList contacts={contacts} searchQuery={searchQuery} />} />
              <Route path="/contact/:id" element={<ContactDetail contacts={contacts} setContacts={setContacts} setTrash={setTrash} />} />
              <Route path="/new" element={<ContactForm contacts={contacts} setContacts={setContacts} />} />
              <Route path="/edit/:id" element={<ContactForm contacts={contacts} setContacts={setContacts} edit />} />
              <Route path="/frequent" element={<PlaceholderPage icon="history" title="Frequently contacted" desc="People you contact most will appear here." />} />
              <Route path="/directory" element={<PlaceholderPage icon="business" title="Directory" desc="Your organization's contacts will appear here." />} />
              <Route path="/label" element={<PlaceholderPage icon="bookmark" title="Labels" desc="Contacts you've labeled will appear here." />} />
              <Route path="/label/:name" element={<LabelPage contacts={contacts} />} />
              <Route path="/trash" element={<TrashPage trash={trash} setTrash={setTrash} contacts={contacts} setContacts={setContacts} />} />
              <Route path="/merge" element={<PlaceholderPage icon="merge_type" title="Merge & fix" desc="Duplicate contacts will appear here." />} />
              <Route path="/import" element={<PlaceholderPage icon="upload" title="Import contacts" desc="Upload a CSV or vCard file." />} />
              <Route path="/export" element={<PlaceholderPage icon="download" title="Export contacts" desc="Download your contacts as a CSV or vCard." />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </>
  );
};

export default App;
