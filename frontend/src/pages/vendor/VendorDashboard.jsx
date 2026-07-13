import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader';
import { FiBox, FiPackage, FiDollarSign, FiPlus, FiList, FiShoppingBag } from 'react-icons/fi';
import '../Dashboard.css';

const VendorDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [productsRes, ordersRes] = await Promise.all([
        API.get('/products/vendor/my'),
        API.get('/orders/vendor')
      ]);
      const products = productsRes.data.products;
      const orders = ordersRes.data.orders;
      const revenue = orders.reduce((sum, order) => {
        return sum + order.items.reduce((itemSum, item) => itemSum + item.price * item.quantity, 0);
      }, 0);

      setStats({
        products: products.length,
        orders: orders.length,
        revenue
      });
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
        <h1>Welcome, {user?.name} 👋</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple"><FiBox /></div>
            <div className="stat-info">
              <h3>{stats.products}</h3>
              <p>Total Products</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue"><FiPackage /></div>
            <div className="stat-info">
              <h3>{stats.orders}</h3>
              <p>Total Orders</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green"><FiDollarSign /></div>
            <div className="stat-info">
              <h3>₹{stats.revenue.toLocaleString()}</h3>
              <p>Total Revenue</p>
            </div>
          </div>
        </div>

        <div className="dashboard-section">
          <h2>⚡ Quick Actions</h2>
          <div className="quick-actions">
            <Link to="/vendor/add-product" className="quick-action-card">
              <div className="icon"><FiPlus /></div>
              <div className="label">Add Product</div>
              <div className="desc">List a new product</div>
            </Link>
            <Link to="/vendor/products" className="quick-action-card">
              <div className="icon"><FiList /></div>
              <div className="label">Manage Products</div>
              <div className="desc">Edit or remove products</div>
            </Link>
            <Link to="/vendor/orders" className="quick-action-card">
              <div className="icon"><FiShoppingBag /></div>
              <div className="label">View Orders</div>
              <div className="desc">Track & ship orders</div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
