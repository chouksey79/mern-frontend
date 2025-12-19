import React, { useState, useEffect } from 'react';
import { getSubscriptions } from '../../services/api';
import './AdminComponent.css';

const NewsletterViewer = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      const response = await getSubscriptions();
      setSubscriptions(response.data);
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
      alert('Error fetching subscriptions');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading subscriptions...</div>;
  }

  return (
    <div className="admin-component">
      <div className="admin-header-section">
        <h2>Newsletter Subscriptions</h2>
        <button className="refresh-btn" onClick={fetchSubscriptions}>
          Refresh
        </button>
      </div>

      <div className="admin-table-container">
        {subscriptions.length === 0 ? (
          <p className="no-data">No newsletter subscriptions yet.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Email Address</th>
                <th>Subscribed At</th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map((subscription) => (
                <tr key={subscription._id}>
                  <td>{subscription.email}</td>
                  <td>{new Date(subscription.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default NewsletterViewer;

