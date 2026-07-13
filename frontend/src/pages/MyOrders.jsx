import { useState, useEffect } from 'react';
import API from '../api/axios';
import Loader from '../components/Loader';
import { FiPackage, FiBox } from 'react-icons/fi';
import './Orders.css';

const statusBadge = (status) => {
  const colors = {
    pending: 'badge-warning',
    processing: 'badge-info',
    shipped: 'badge-primary',
    delivered: 'badge-success',
    cancelled: 'badge-danger'
  };
  return <span className={`badge ${colors[status] || 'badge-info'}`}>{status}</span>;
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get('/orders/my');
      setOrders(data.orders);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="page-container"><Loader /></div>;

  return (
    <div className="page-container orders-page">
      <div className="container">
        <h1><FiPackage /> My Orders</h1>

        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📦</div>
            <h3>No Orders Yet</h3>
            <p>You haven't placed any orders yet.</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order._id} className="order-card">
                <div className="order-card-header">
                  <div>
                    <div className="order-id">Order #{order._id.slice(-8).toUpperCase()}</div>
                    <div className="order-date">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                  </div>
                  {statusBadge(order.status)}
                </div>
                <div className="order-card-body">
                  <div className="order-items-list">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="order-item-row">
                        <div className="order-item-img">
                          {item.image ? <img src={`http://localhost:5000${item.image}`} alt={item.name} /> : <FiBox />}
                        </div>
                        <div className="order-item-details">
                          <div className="order-item-name">{item.name}</div>
                          <div className="order-item-qty">Qty: {item.quantity} • {statusBadge(item.status)}</div>
                        </div>
                        <div className="order-item-price">₹{(item.price * item.quantity).toLocaleString()}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="order-card-footer">
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    📍 {order.shippingAddress?.city}, {order.shippingAddress?.state}
                  </span>
                  <div className="order-total">Total: ₹{order.totalPrice?.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
