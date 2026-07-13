import { useState, useEffect } from 'react';
import API from '../../api/axios';
import Loader from '../../components/Loader';
import { FiBarChart2, FiUsers, FiBox, FiPackage, FiDollarSign, FiTrendingUp } from 'react-icons/fi';
import '../Dashboard.css';
import './Admin.css';

const Reports = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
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

  const maxRevenue = Math.max(...(stats?.monthlyRevenue?.map(m => m.revenue) || [1]), 1);

  return (
    <div className="page-container admin-page">
      <div className="container">
        <h1><FiBarChart2 /> Reports & Analytics</h1>

        {/* Summary Stats */}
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
        </div>

        <div className="reports-grid">
          {/* Orders by Status */}
          <div className="report-card">
            <h3><FiPackage /> Orders by Status</h3>
            {stats?.ordersByStatus?.length > 0 ? (
              stats.ordersByStatus.map(item => (
                <div key={item._id} className="report-item">
                  <span className="label">{item._id}</span>
                  <span className="value">{item.count}</span>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No data available</p>
            )}
          </div>

          {/* User Breakdown */}
          <div className="report-card">
            <h3><FiUsers /> User Breakdown</h3>
            <div className="report-item">
              <span className="label">Customers</span>
              <span className="value">{stats?.totalCustomers || 0}</span>
            </div>
            <div className="report-item">
              <span className="label">Vendors (Approved)</span>
              <span className="value">{(stats?.totalVendors || 0) - (stats?.pendingVendors || 0)}</span>
            </div>
            <div className="report-item">
              <span className="label">Vendors (Pending)</span>
              <span className="value" style={{ color: 'var(--warning)' }}>{stats?.pendingVendors || 0}</span>
            </div>
          </div>

          {/* Monthly Revenue */}
          <div className="report-card" style={{ gridColumn: '1 / -1' }}>
            <h3><FiTrendingUp /> Monthly Revenue</h3>
            {stats?.monthlyRevenue?.length > 0 ? (
              stats.monthlyRevenue.map(item => (
                <div key={item._id} className="revenue-bar">
                  <span className="month">{item._id}</span>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ width: `${Math.max((item.revenue / maxRevenue) * 100, 10)}%` }}
                    >
                      {item.orders} orders
                    </div>
                  </div>
                  <span className="amount">₹{item.revenue.toLocaleString()}</span>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', padding: '20px 0' }}>No revenue data yet. Data will appear once orders are placed.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
