import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="auth-container">
      <div className="glass-card home-welcome-card">
        <div className="home-logo-box">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
            <span className="logo-gradient">MERN</span> Auth
          </h1>
          <p className="card-subtitle">Secure Authentication Boilerplate</p>
        </div>

        <h2>Core Stack Features</h2>
        <p style={{ margin: '1rem 0 2rem 0', fontSize: '0.95rem' }}>
          An production-ready implementation featuring JWT Authorization, Express middleware,
          Mongoose models with password hashing, React Context state, Axios interceptors, and protected routing.
        </p>

        <div className="home-action-buttons">
          {user ? (
            <Link to="/dashboard" className="btn-primary" style={{ textDecoration: 'none' }}>
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn-secondary-outline">
                Sign In
              </Link>
              <Link to="/register" className="btn-primary-link">
                <button className="btn-primary" style={{ marginTop: 0 }}>
                  Create Account
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
