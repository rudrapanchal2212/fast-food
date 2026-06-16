import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">🍔 Fast Fatehpura</Link>
        <nav>
          <ul className="navbar-menu">
            <li><Link to="/">Home</Link></li>
            <li>
              <Link to="/register-restaurant" style={{ color: 'var(--secondary)', fontWeight: 700 }}>
                🏪 Register Restaurant
              </Link>
            </li>
            {user ? (
              <>
                <li><span className="user-greeting">👤 {user.name}</span></li>
                <li><button className="logout-btn" onClick={logout}>Logout</button></li>
              </>
            ) : (
              <li><Link to="/login" style={{color: 'var(--primary)', fontWeight: 700}}>Login</Link></li>
            )}
            <li>
              <Link to="/cart" className="cart-icon-wrap">
                <span style={{fontSize: '1.4rem'}}>🛒</span>
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
