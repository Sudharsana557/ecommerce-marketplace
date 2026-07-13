import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from './Loader';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // Vendor approval check
  if (user.role === 'vendor' && !user.isApproved && roles?.includes('vendor')) {
    return (
      <div className="page-container">
        <div className="container">
          <div className="empty-state">
            <div className="icon">⏳</div>
            <h3>Pending Approval</h3>
            <p>Your vendor account is awaiting admin approval. You'll be notified once approved.</p>
          </div>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
