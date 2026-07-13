import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiCheckCircle, FiPackage, FiHome, FiMail } from 'react-icons/fi';

const OrderSuccess = () => {
  const location = useLocation();
  const emailUrl = location.state?.emailUrl;

  useEffect(() => {
    // Automatically open the mock email confirmation in a new tab
    if (emailUrl) {
      window.open(emailUrl, '_blank');
    }
  }, [emailUrl]);

  return (
    <div className="page-container">
      <div className="container" style={{ textAlign: 'center', paddingTop: '80px', paddingBottom: '80px' }}>
        <div style={{ animation: 'fadeInUp 0.6s ease' }}>
          <FiCheckCircle size={80} color="var(--success)" style={{ marginBottom: '24px' }} />
          <h1 style={{ fontSize: '2.2rem', marginBottom: '12px' }}>Order Placed Successfully! 🎉</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto 24px', lineHeight: 1.7 }}>
            Thank you for your purchase! Your order has been placed and will be processed soon.
            You'll receive updates on your order status.
          </p>

          {emailUrl && (
            <div style={{ background: 'rgba(31, 162, 255, 0.1)', border: '1px solid var(--primary)', padding: '20px', borderRadius: 'var(--radius-md)', maxWidth: '500px', margin: '0 auto 36px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
               <div style={{ color: 'var(--text-primary)', fontWeight: 600 }}><FiMail /> We've generated your mock email receipt!</div>
               <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>
                 A new tab should have opened automatically with your Ethereal mock email. If it was blocked, you can open it below:
               </p>
               <a href={emailUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                 Open Email Receipt Manually
               </a>
            </div>
          )}

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Link to="/my-orders" className="btn btn-primary btn-lg">
              <FiPackage /> View My Orders
            </Link>
            <Link to="/" className="btn btn-secondary btn-lg">
              <FiHome /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
