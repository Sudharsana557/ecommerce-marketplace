import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import Loader from '../../components/Loader';
import { FiUsers, FiBox, FiPackage, FiDollarSign, FiUserCheck, FiShield, FiBarChart2 } from 'react-icons/fi';
import '../Dashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await API.get('/admin/reports');
      setStats(data.stats);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="page-container"><Loader /></div>;

  return (
    <div className="page-container dashboard-page">
      <div className="container">
        <h1><FiShield /> Admin Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple"><FiUsers /></div>
            <div className="stat-info">
              <h3>{stats?.totalUsers || 0}</h3>
              <p>Total Users</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue"><FiBox /></div>
            <div className="stat-info">
              <h3>{stats?.totalProducts || 0}</h3>
              <p>Total Products</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green"><FiPackage /></div>
            <div className="stat-info">
              <h3>{stats?.totalOrders || 0}</h3>
              <p>Total Orders</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange"><FiDollarSign /></div>
            <div className="stat-info">
              <h3>₹{(stats?.totalRevenue || 0).toLocaleString()}</h3>
              <p>Total Revenue</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon red"><FiUserCheck /></div>
            <div className="stat-info">
              <h3>{stats?.pendingVendors || 0}</h3>
              <p>Pending Vendors</p>
            </div>
          </div>
        </div>

        <div className="dashboard-section">
          <h2>⚡ Quick Actions</h2>
          <div className="quick-actions">
            <Link to="/admin/users" className="quick-action-card">
              <div className="icon"><FiUsers /></div>
              <div className="label">Manage Users</div>
              <div className="desc">{stats?.totalCustomers} customers, {stats?.totalVendors} vendors</div>
            </Link>
            <Link to="/admin/vendors" className="quick-action-card">
              <div className="icon"><FiUserCheck /></div>
              <div className="label">Approve Vendors</div>
              <div className="desc">{stats?.pendingVendors} pending</div>
            </Link>
            <Link to="/admin/orders" className="quick-action-card">
              <div className="icon"><FiPackage /></div>
              <div className="label">All Orders</div>
              <div className="desc">Monitor all orders</div>
            </Link>
            <Link to="/admin/reports" className="quick-action-card">
              <div className="icon"><FiBarChart2 /></div>
              <div className="label">Reports</div>
              <div className="desc">View analytics</div>
            </Link>
          </div>
        </div>

        {/* Recent Orders */}
        {stats?.recentOrders?.length > 0 && (
          <div className="dashboard-section">
            <h2>📦 Recent Orders</h2>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map(order => (
                    <tr key={order._id}>
                      <td style={{ color: 'var(--primary-light)', fontWeight: 600 }}>#{order._id.slice(-8).toUpperCase()}</td>
                      <td>{order.customer?.name}</td>
                      <td style={{ fontWeight: 600, color: 'var(--success)' }}>₹{order.totalPrice?.toLocaleString()}</td>
                      <td>
                        <span className={`badge badge-${order.status === 'delivered' ? 'success' : order.status === 'cancelled' ? 'danger' : order.status === 'shipped' ? 'primary' : 'warning'}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
