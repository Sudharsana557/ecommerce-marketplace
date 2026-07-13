import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useCart } from '../context/CartContext';
import { FiMapPin, FiCreditCard, FiSmartphone, FiShield, FiX, FiCheck } from 'react-icons/fi';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    zip: ''
  });

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [showUpiModal, setShowUpiModal] = useState(false);
  const [upiPin, setUpiPin] = useState('');
  const [upiError, setUpiError] = useState('');
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const initiatePayment = (e) => {
    e.preventDefault();
    if (paymentMethod === 'UPI') {
      setShowUpiModal(true);
      setUpiPin('');
      setUpiError('');
    } else {
      processOrder();
    }
  };

  const handleUpiSubmit = () => {
    if (upiPin.length < 4) {
      setUpiError('Valid PIN required (4-6 digits).');
      return;
    }
    
    setUpiError('');
    setPaymentProcessing(true);

    // Simulate UPI API interaction and Bank processing
    setTimeout(() => {
      setPaymentProcessing(false);
      setPaymentSuccess(true);
      
      setTimeout(() => {
        setShowUpiModal(false);
        setPaymentSuccess(false);
        processOrder();
      }, 1500);
    }, 2500); // 2.5s payment processing delay
  };

  const processOrder = async () => {
    setLoading(true);
    setError('');
    try {
      const orderData = {
        items: cartItems.map(item => ({
          product: item._id,
          quantity: item.quantity
        })),
        shippingAddress: address,
        paymentMethod: paymentMethod // Track method chosen
      };

      const res = await API.post('/orders', orderData);
      clearCart();
      if (res.data?.emailUrl) {
        window.location.href = res.data.emailUrl;
      } else {
        navigate('/order-success');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error placing order');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="page-container checkout-page">
      <div className="container">
        <h1>Checkout</h1>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="checkout-layout">
          <form className="checkout-form-card" onSubmit={initiatePayment}>
            <h2><FiMapPin /> Shipping Address</h2>

            <div className="form-group">
              <label>Street Address</label>
              <input type="text" className="form-control" name="street" placeholder="123 Main Street" value={address.street} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>City</label>
              <input type="text" className="form-control" name="city" placeholder="Chennai" value={address.city} onChange={handleChange} required />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label>State</label>
                <input type="text" className="form-control" name="state" placeholder="Tamil Nadu" value={address.state} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>ZIP Code</label>
                <input type="text" className="form-control" name="zip" placeholder="600001" value={address.zip} onChange={handleChange} required />
              </div>
            </div>

            <h2 style={{ marginTop: '32px' }}><FiCreditCard /> Payment Method</h2>
            <div className="payment-options">
              
              <label className={`payment-method-card ${paymentMethod === 'UPI' ? 'active' : ''}`}>
                <input type="radio" value="UPI" checked={paymentMethod === 'UPI'} onChange={(e) => setPaymentMethod(e.target.value)} className="hidden-radio" />
                <div className="pm-icon upi-icon"><FiSmartphone /></div>
                <div className="pm-info">
                  <h4>UPI Payment</h4>
                  <p>Pay with Google Pay, PhonePe, Paytm</p>
                </div>
                <div className="pm-radio-circle"></div>
              </label>

              <label className={`payment-method-card ${paymentMethod === 'COD' ? 'active' : ''}`}>
                <input type="radio" value="COD" checked={paymentMethod === 'COD'} onChange={(e) => setPaymentMethod(e.target.value)} className="hidden-radio" />
                <div className="pm-icon cod-icon">💵</div>
                <div className="pm-info">
                  <h4>Cash on Delivery</h4>
                  <p>Pay when order is at your door</p>
                </div>
                <div className="pm-radio-circle"></div>
              </label>

            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '24px' }} disabled={loading}>
              {loading ? 'Processing...' : (paymentMethod === 'UPI' ? `Pay ₹${cartTotal.toLocaleString()} & Place Order` : `Place Order — ₹${cartTotal.toLocaleString()}`)}
            </button>
          </form>

          <div className="checkout-items">
            <h3>Order Items ({cartItems.length})</h3>
            {cartItems.map(item => (
              <div key={item._id} className="checkout-item">
                <span className="name">{item.name}</span>
                <span className="qty">×{item.quantity}</span>
                <span className="price">₹{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
            <div className="summary-row total" style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem' }}>
              <span>Total</span>
              <span style={{ color: 'var(--success)' }}>₹{cartTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fake UPI Modal */}
      {showUpiModal && (
        <div className="upi-modal-overlay">
          <div className="upi-modal">
            
            {/* Modal Header */}
            <div className="upi-modal-header">
               <div className="upi-brand">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" alt="UPI" className="upi-logo" style={{height:'30px', filter: 'brightness(0) invert(1)'}} />
                 <span>Secure Payment</span>
               </div>
               {!paymentProcessing && !paymentSuccess && (
                 <button className="btn-close-modal" onClick={() => setShowUpiModal(false)}><FiX /></button>
               )}
            </div>

            <div className="upi-amount-display">
               Paying <strong>₹{cartTotal.toLocaleString()}</strong> to e-com Marketplace
            </div>

            <div className="upi-modal-body">
               {paymentSuccess ? (
                  <div className="upi-success-state">
                     <div className="check-circle"><FiCheck size={40} /></div>
                     <h3>Payment Successful</h3>
                     <p>Redirecting to order confirmation...</p>
                  </div>
               ) : paymentProcessing ? (
                  <div className="upi-processing-state">
                     <div className="spinner"></div>
                     <h3>Processing Payment</h3>
                     <p>Please do not close this window</p>
                  </div>
               ) : (
                  <div className="upi-pin-entry">
                     <div className="bank-info">
                       <span className="bank-name">Mock Bank Ltd.</span>
                       <span className="acc-mask">•••• 1234</span>
                     </div>
                     <p className="pin-instruction">Enter 4 or 6 digit UPI PIN</p>
                     
                     <input 
                       type="password" 
                       className="upi-pin-input" 
                       maxLength={6} 
                       value={upiPin} 
                       onChange={(e) => setUpiPin(e.target.value.replace(/[^0-9]/g, ''))}
                       placeholder="••••"
                       autoFocus
                     />
                     
                     {upiError && <p className="upi-error">{upiError}</p>}

                     <div className="upi-secure-badge">
                        <FiShield /> <span>100% Secure & Encrypted Connection</span>
                     </div>

                     <button className="btn btn-primary upi-submit-btn" onClick={handleUpiSubmit}>
                       Confirm & Pay
                     </button>
                  </div>
               )}
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
};

export default Checkout;
