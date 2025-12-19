import React, { useState, useEffect } from 'react';
import { getClients, createClient, updateClient, deleteClient } from '../../services/api';
import './AdminComponent.css';

const ClientManagement = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    designation: '',
    image: null
  });

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await getClients();
      setClients(response.data);
    } catch (error) {
      console.error('Error fetching clients:', error);
      alert('Error fetching clients');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    if (e.target.name === 'image') {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const submitData = new FormData();
    submitData.append('name', formData.name);
    submitData.append('description', formData.description);
    submitData.append('designation', formData.designation);
    if (formData.image) {
      submitData.append('image', formData.image);
    }

    try {
      if (editingClient) {
        await updateClient(editingClient._id, submitData);
      } else {
        await createClient(submitData);
      }
      fetchClients();
      resetForm();
      alert(editingClient ? 'Client updated successfully!' : 'Client created successfully!');
    } catch (error) {
      console.error('Error saving client:', error);
      alert('Error saving client');
    }
  };

  const handleEdit = (client) => {
    setEditingClient(client);
    setFormData({
      name: client.name,
      description: client.description,
      designation: client.designation,
      image: null
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      try {
        await deleteClient(id);
        fetchClients();
        alert('Client deleted successfully!');
      } catch (error) {
        console.error('Error deleting client:', error);
        alert('Error deleting client');
      }
    }
  };

  const resetForm = () => {
    setFormData({ name: '', description: '', designation: '', image: null });
    setEditingClient(null);
    setShowForm(false);
  };

  if (loading) {
    return <div className="loading">Loading clients...</div>;
  }

  return (
    <div className="admin-component">
      <div className="admin-header-section">
        <h2>Client Management</h2>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Client'}
        </button>
      </div>

      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Client Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
              required
            />
          </div>
          <div className="form-group">
            <label>Designation *</label>
            <input
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleInputChange}
              placeholder="e.g., CEO, Web Developer, Designer"
              required
            />
          </div>
          <div className="form-group">
            <label>Image *</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleInputChange}
              required={!editingClient}
            />
            {editingClient && !formData.image && (
              <p className="form-note">Leave empty to keep current image</p>
            )}
          </div>
          <button type="submit" className="submit-btn">
            {editingClient ? 'Update Client' : 'Create Client'}
          </button>
        </form>
      )}

      <div className="admin-table-container">
        {clients.length === 0 ? (
          <p className="no-data">No clients found. Add your first client!</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Designation</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                <tr key={client._id}>
                  <td>
                    <img 
                      src={`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}${client.image}`} 
                      alt={client.name}
                      className="table-image"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/100?text=Image';
                      }}
                    />
                  </td>
                  <td>{client.name}</td>
                  <td>{client.designation}</td>
                  <td className="description-cell">{client.description}</td>
                  <td>
                    <button 
                      className="edit-btn"
                      onClick={() => handleEdit(client)}
                    >
                      Edit
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => handleDelete(client._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ClientManagement;

