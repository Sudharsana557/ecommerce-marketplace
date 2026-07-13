import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import { FiUpload } from 'react-icons/fi';
import './Vendor.css';

const categories = ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Toys', 'Health & Beauty', 'Automotive', 'Food & Beverages', 'Other'];

const AddProduct = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', description: '', price: '', category: 'Electronics', stock: ''
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => data.append(key, formData[key]));
      if (image) data.append('image', image);

      await API.post('/products', data);
      navigate('/vendor/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="container vendor-form-page">
        <h1>Add New Product</h1>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="vendor-form-card">
          <form onSubmit={handleSubmit}>
            <div className="image-upload">
              <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Product Image</label>
              <div className="image-upload-area">
                <input type="file" accept="image/*" onChange={handleImageChange} />
                <div className="icon"><FiUpload /></div>
                <p>Click or drag to upload image</p>
              </div>
              {preview && (
                <div className="image-preview">
                  <img src={preview} alt="Preview" />
                </div>
              )}
            </div>

            <div className="form-group">
              <label>Product Name</label>
              <input type="text" className="form-control" name="name" placeholder="Enter product name" value={formData.name} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea className="form-control" name="description" rows={4} placeholder="Describe your product..." value={formData.description} onChange={handleChange} required />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group">
                <label>Price (₹)</label>
                <input type="number" className="form-control" name="price" placeholder="0" min="0" value={formData.price} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Stock</label>
                <input type="number" className="form-control" name="stock" placeholder="0" min="0" value={formData.stock} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Category</label>
              <select className="form-control" name="category" value={formData.category} onChange={handleChange}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'Creating...' : 'Create Product'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
