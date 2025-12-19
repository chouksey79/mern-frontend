import React, { useState, useEffect } from 'react';
import { getClients } from '../services/api';
import './HappyClients.css';

const HappyClients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await getClients();
      setClients(response.data);
    } catch (error) {
      console.error('Error fetching clients:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="happy-clients" id="testimonials">
        <div className="happy-clients-container">
          <h2 className="section-title">Happy Clients</h2>
          <p className="loading-text">Loading clients...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="happy-clients" id="testimonials">
      <div className="happy-clients-container">
        <h2 className="section-title">Happy Clients</h2>
        {clients.length === 0 ? (
          <p className="no-clients">No client testimonials available yet.</p>
        ) : (
          <div className="clients-grid">
            {clients.map((client) => (
              <div key={client._id} className="client-card">
                <div className="client-image">
                  <img 
                    src={client.image.startsWith('http') ? client.image : `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}${client.image}`}
                    alt={client.name}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/150?text=Client';
                    }}
                  />
                </div>
                <p className="client-description">{client.description}</p>
                <h4 className="client-name">{client.name}</h4>
                <p className="client-designation">{client.designation}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default HappyClients;

