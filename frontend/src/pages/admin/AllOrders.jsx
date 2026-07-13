import { useState, useEffect } from 'react';
import API from '../../api/axios';
import Loader from '../../components/Loader';
import { FiPackage, FiBox } from 'react-icons/fi';
import '../Orders.css';

const statusBadge = (status) => {
  const colors = { pending: 'badge-warning', processing: 'badge-info', shipped: 'badge-primary', delivered: 'badge-success', cancelled: 'badge-danger' };
  return <span className={`badge ${colors[status] || 'badge-info'}`}>{status}</span>;
};

const AllOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get('/admin/orders');
      setOrders(data.orders);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await API.put(`/orders/${orderId}/status`, { status: newStatus });
      fetchOrders();
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating status');
    }
  };

  if (loading) return <div className="page-container"><Loader /></div>;

  return (
    <div className="page-container orders-page">
      <div className="container">
        <h1><FiPackage /> All Orders ({orders.length})</h1>

        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📦</div>
            <h3>No Orders</h3>
            <p>No orders have been placed yet.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order._id}>
                    <td style={{ color: 'var(--primary-light)', fontWeight: 600 }}>
                      #{order._id.slice(-8).toUpperCase()}
                    </td>
                    <td>
                      <div>
                        <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{order.customer?.name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{order.customer?.email}</div>
                      </div>
                    </td>
                    <td>{order.items?.length} items</td>
                    <td style={{ fontWeight: 600, color: 'var(--success)' }}>₹{order.totalPrice?.toLocaleString()}</td>
                    <td>{statusBadge(order.status)}</td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>
                      <select
                        className="status-select"
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllOrders;
