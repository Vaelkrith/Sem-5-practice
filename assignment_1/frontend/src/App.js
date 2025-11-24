import React, { useState } from 'react';
import './App.css';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="app-container">
      <div className="app-wrapper">
        <header className="app-header">
          <h1>🔐 Gatekeeper</h1>
          <p>Code Academy Student Portal</p>
        </header>

        <main className="app-main">
          {currentPage === 'login' ? (
            <Login onLoginSuccess={setUser} onSwitchToSignup={() => setCurrentPage('signup')} />
          ) : (
            <Signup onSignupSuccess={() => setCurrentPage('login')} onSwitchToLogin={() => setCurrentPage('login')} />
          )}
        </main>

        <footer className="app-footer">
          {currentPage === 'login' ? (
            <p>Don't have an account? <button onClick={() => setCurrentPage('signup')} className="link-button">Sign Up</button></p>
          ) : (
            <p>Already have an account? <button onClick={() => setCurrentPage('login')} className="link-button">Log In</button></p>
          )}
        </footer>
      </div>
    </div>
  );
}

export default App;
