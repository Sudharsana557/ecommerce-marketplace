import { useState, useEffect } from 'react';
import API from '../../api/axios';
import Loader from '../../components/Loader';
import { FiUserCheck, FiCheck } from 'react-icons/fi';
import './Admin.css';

const ManageVendors = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      const { data } = await API.get('/admin/vendors/pending');
      setVendors(data.vendors);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (vendorId) => {
    try {
      await API.put(`/admin/vendors/${vendorId}/approve`);
      setVendors(vendors.filter(v => v._id !== vendorId));
    } catch (error) {
      alert(error.response?.data?.message || 'Error approving vendor');
    }
  };

  if (loading) return <div className="page-container"><Loader /></div>;

  return (
    <div className="page-container admin-page">
      <div className="container">
        <h1><FiUserCheck /> Pending Vendor Approvals ({vendors.length})</h1>

        {vendors.length === 0 ? (
          <div className="empty-state">
            <div className="icon">✅</div>
            <h3>All Caught Up!</h3>
            <p>No pending vendor approvals at this time.</p>
          </div>
        ) : (
          <div className="user-card-grid">
            {vendors.map(vendor => (
              <div key={vendor._id} className="user-card">
                <div className="user-avatar-lg">
                  {vendor.name?.charAt(0).toUpperCase()}
                </div>
                <div className="user-info">
                  <h3>{vendor.name}</h3>
                  <div className="email">{vendor.email}</div>
                  <div className="meta">
                    <span className="badge badge-warning">Pending</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Applied: {new Date(vendor.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <button className="btn btn-success btn-sm" onClick={() => handleApprove(vendor._id)}>
                  <FiCheck /> Approve
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageVendors;
