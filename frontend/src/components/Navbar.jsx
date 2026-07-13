import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiHome, FiPackage, FiGrid, FiLogOut, FiMenu, FiX, FiUser, FiShield, FiBox } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span>🛒</span> Cartify
        </Link>

        <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/" className={`nav-link ${isActive('/')}`}>
            <FiHome /> Home
          </Link>

          {user ? (
            <>
              {user.role === 'customer' && (
                <>
                  <Link to="/cart" className={`nav-link nav-cart ${isActive('/cart')}`}>
                    <FiShoppingCart />
                    Cart
                    {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                  </Link>
                  <Link to="/my-orders" className={`nav-link ${isActive('/my-orders')}`}>
                    <FiPackage /> Orders
                  </Link>
                </>
              )}

              {user.role === 'vendor' && (
                <>
                  <Link to="/vendor/dashboard" className={`nav-link ${isActive('/vendor/dashboard')}`}>
                    <FiGrid /> Dashboard
                  </Link>
                  <Link to="/vendor/products" className={`nav-link ${isActive('/vendor/products')}`}>
                    <FiBox /> Products
                  </Link>
                  <Link to="/vendor/orders" className={`nav-link ${isActive('/vendor/orders')}`}>
                    <FiPackage /> Orders
                  </Link>
                </>
              )}

              {user.role === 'admin' && (
                <>
                  <Link to="/admin/dashboard" className={`nav-link ${isActive('/admin/dashboard')}`}>
                    <FiShield /> Dashboard
                  </Link>
                  <Link to="/admin/users" className={`nav-link ${isActive('/admin/users')}`}>
                    <FiUser /> Users
                  </Link>
                  <Link to="/admin/orders" className={`nav-link ${isActive('/admin/orders')}`}>
                    <FiPackage /> Orders
                  </Link>
                </>
              )}

              <div className="nav-user">
                <div className="nav-user-info">
                  <div className="nav-avatar">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="nav-username">{user.name}</div>
                    <div className="nav-role">{user.role}</div>
                  </div>
                </div>
                <button className="btn-logout" onClick={handleLogout}>
                  <FiLogOut /> Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className={`nav-link ${isActive('/login')}`}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
