import React, { useState, useEffect } from 'react';
import { getContacts } from '../../services/api';
import './AdminComponent.css';

const ContactViewer = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await getContacts();
      setContacts(response.data);
    } catch (error) {
      console.error('Error fetching contacts:', error);
      alert('Error fetching contacts');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading contacts...</div>;
  }

  return (
    <div className="admin-component">
      <div className="admin-header-section">
        <h2>Contact Form Submissions</h2>
        <button className="refresh-btn" onClick={fetchContacts}>
          Refresh
        </button>
      </div>

      <div className="admin-table-container">
        {contacts.length === 0 ? (
          <p className="no-data">No contact submissions yet.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Email</th>
                <th>Mobile Number</th>
                <th>City</th>
                <th>Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact._id}>
                  <td>{contact.fullName}</td>
                  <td>{contact.email}</td>
                  <td>{contact.mobileNumber}</td>
                  <td>{contact.city}</td>
                  <td>{new Date(contact.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ContactViewer;

