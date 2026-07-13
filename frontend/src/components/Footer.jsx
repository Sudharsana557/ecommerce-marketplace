import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>🛒 MarketPlace</h3>
            <p>Your one-stop online marketplace connecting vendors and customers with the best products at amazing prices.</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>

          <div className="footer-section">
            <h4>Categories</h4>
            <Link to="/?category=Electronics">Electronics</Link>
            <Link to="/?category=Clothing">Clothing</Link>
            <Link to="/?category=Home & Garden">Home & Garden</Link>
            <Link to="/?category=Sports">Sports</Link>
          </div>

          <div className="footer-section">
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Contact Us</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} MarketPlace. All rights reserved. Built with ❤️ using MERN Stack.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
