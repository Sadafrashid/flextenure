import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">Flex<span>Tenure</span></Link>

      <div className="nav-links">
        <Link to="/how-it-works">How It Works</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/faq">FAQ</Link>
        {user && user.role === 'merchant' && <Link to="/merchant/dashboard">Dashboard</Link>}
        {user && user.role === 'customer' && <Link to="/customer/dashboard">My EMIs</Link>}
        {user && user.role === 'customer' && <Link to="/customer/finance">Finance Hub</Link>}
      </div>

      <div className="nav-cta">
        {!user ? (
          <>
            <Link to="/login" className="btn btn-ghost">Login</Link>
            <Link to="/register" className="btn btn-primary">Get Started</Link>
          </>
        ) : (
          <>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              Hi, {user.name?.split(' ')[0]}
            </span>
            <button onClick={handleLogout} className="btn btn-outline">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
