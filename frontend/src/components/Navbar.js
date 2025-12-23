
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="navbar-logo">
          <Link to="/">DreamRoom</Link>
        </div>
        <div className="navbar-links">
          <Link to="/about" className="navbar-link">About Us</Link>
          <Link to="/universities" className="navbar-link">Universities</Link>
          {user && <Link to="/" className="navbar-link">Dorms</Link>}
          {isAdmin && <Link to="/add-dorm" className="navbar-link admin-link">Add Dorm</Link>}
          {user ? (
            <div className="navbar-user">
              <span className="navbar-username">
                ID: {user.uniqueId}
                {isAdmin && <span className="admin-badge">Admin</span>}
              </span>
              <button onClick={handleLogout} className="navbar-logout">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="navbar-link">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
