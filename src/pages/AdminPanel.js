import React, { useState } from 'react';
import ProjectManagement from '../components/admin/ProjectManagement';
import ClientManagement from '../components/admin/ClientManagement';
import ContactViewer from '../components/admin/ContactViewer';
import NewsletterViewer from '../components/admin/NewsletterViewer';
import './AdminPanel.css';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('projects');

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <a href="/" className="back-to-site">Back to Site</a>
      </div>
      <div className="admin-nav">
        <button 
          className={activeTab === 'projects' ? 'active' : ''}
          onClick={() => setActiveTab('projects')}
        >
          Projects
        </button>
        <button 
          className={activeTab === 'clients' ? 'active' : ''}
          onClick={() => setActiveTab('clients')}
        >
          Clients
        </button>
        <button 
          className={activeTab === 'contacts' ? 'active' : ''}
          onClick={() => setActiveTab('contacts')}
        >
          Contact Forms
        </button>
        <button 
          className={activeTab === 'newsletter' ? 'active' : ''}
          onClick={() => setActiveTab('newsletter')}
        >
          Newsletter
        </button>
      </div>
      <div className="admin-content">
        {activeTab === 'projects' && <ProjectManagement />}
        {activeTab === 'clients' && <ClientManagement />}
        {activeTab === 'contacts' && <ContactViewer />}
        {activeTab === 'newsletter' && <NewsletterViewer />}
      </div>
    </div>
  );
};

export default AdminPanel;

