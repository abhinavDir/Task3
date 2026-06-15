import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  // Format creation timestamp
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="dashboard-container">
      <div className="glass-card">
        <div className="welcome-banner">
          <h3>Welcome, {user?.name || 'User'}!</h3>
          <p>You have successfully authenticated and accessed this protected Dashboard area.</p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-main-panel">
            <h2>User Account Profile Details</h2>
            <p>Below is your profile data, secured on the database and retrieved via verified JWT authentication.</p>

            <div className="user-details-list">
              <div className="user-detail-row">
                <span className="detail-label">User ID (MongoDB)</span>
                <span className="detail-value">{user?._id || 'N/A'}</span>
              </div>
              <div className="user-detail-row">
                <span className="detail-label">Full Name</span>
                <span className="detail-value">{user?.name || 'N/A'}</span>
              </div>
              <div className="user-detail-row">
                <span className="detail-label">Email Address</span>
                <span className="detail-value">{user?.email || 'N/A'}</span>
              </div>
              <div className="user-detail-row">
                <span className="detail-label">Account Created</span>
                <span className="detail-value">{formatDate(user?.createdAt)}</span>
              </div>
            </div>
          </div>

          <div className="dashboard-sidebar-panel">
            <div className="user-profile-badge">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <h4>Session Active</h4>
            <p style={{ fontSize: '0.85rem', margin: '0.5rem 0 1.5rem 0' }}>
              Your JSON Web Token is stored in localStorage and attached to authenticated API requests.
            </p>
            <button onClick={logout} className="btn-logout" style={{ width: '100%' }}>
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
