import React, { useState, useEffect } from 'react';
import './Dashboard.css';

function Dashboard({ user, onLogout }) {
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllUsers();
  }, []);

  const fetchAllUsers = async () => {
    try {
      const response = await fetch('http://localhost:5000/users');
      const data = await response.json();
      if (data.success) {
        setAllUsers(data.users);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-content">
          <h2>Welcome, {user.name}! 👋</h2>
          <p>You have successfully logged in to the portal</p>
        </div>
        <button onClick={onLogout} className="logout-btn">Logout</button>
      </div>

      <div className="user-info">
        <h3>Your Profile</h3>
        <div className="info-grid">
          <div className="info-item">
            <span className="label">Name:</span>
            <span className="value">{user.name}</span>
          </div>
          <div className="info-item">
            <span className="label">Email:</span>
            <span className="value">{user.email}</span>
          </div>
          <div className="info-item">
            <span className="label">User ID:</span>
            <span className="value">#{user.id}</span>
          </div>
        </div>
      </div>

      <div className="registered-users">
        <h3>Registered Students ({allUsers.length})</h3>
        {loading ? (
          <p className="loading">Loading...</p>
        ) : allUsers.length > 0 ? (
          <div className="users-list">
            {allUsers.map((u) => (
              <div key={u.id} className="user-card">
                <div className="card-header">
                  <span className="user-name">{u.name}</span>
                  <span className="user-id">ID: {u.id}</span>
                </div>
                <div className="card-body">
                  <p><strong>Email:</strong> {u.email}</p>
                  <p><strong>Registered:</strong> {new Date(u.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-users">No registered students yet</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
