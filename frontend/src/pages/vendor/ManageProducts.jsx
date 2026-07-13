import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import Loader from '../../components/Loader';
import { FiPlus, FiEdit, FiTrash2, FiBox } from 'react-icons/fi';
import './Vendor.css';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Edit State
  const [editingProduct, setEditingProduct] = useState(null);
  const [editData, setEditData] = useState({ name: '', description: '', price: '', stock: '', category: '' });
  const [editImage, setEditImage] = useState(null);
  const [editSaving, setEditSaving] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await API.get('/products/vendor/my');
      setProducts(data.products);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await API.delete(`/products/${id}`);
      setProducts(products.filter(p => p._id !== id));
    } catch (error) {
      alert(error.response?.data?.message || 'Error deleting product');
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setEditData({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      category: product.category
    });
    setEditImage(null);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditSaving(true);
    try {
      const data = new FormData();
      Object.keys(editData).forEach(key => data.append(key, editData[key]));
      if (editImage) data.append('image', editImage);

      const res = await API.put(`/products/${editingProduct._id}`, data);
      
      // Update locally
      setProducts(products.map(p => p._id === editingProduct._id ? res.data.product : p));
      setEditingProduct(null);
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating product');
    } finally {
      setEditSaving(false);
    }
  };

  if (loading) return <div className="page-container"><Loader /></div>;

  return (
    <div className="page-container manage-products-page">
      <div className="container">
        <div className="manage-header">
          <h1>My Products ({products.length})</h1>
          <Link to="/vendor/add-product" className="btn btn-primary">
            <FiPlus /> Add Product
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📦</div>
            <h3>No Products Yet</h3>
            <p>Start by adding your first product.</p>
            <Link to="/vendor/add-product" className="btn btn-primary">Add Product</Link>
          </div>
        ) : (
          <div className="product-manage-grid">
            {products.map(product => (
              <div key={product._id} className="product-manage-card">
                <div className="product-manage-img">
                  {product.image ? (
                    <img src={`http://localhost:5000${product.image}`} alt={product.name} />
                  ) : (
                    <FiBox size={28} color="var(--text-muted)" />
                  )}
                </div>
                <div className="product-manage-info">
                  <h3>{product.name}</h3>
                  <div className="meta">
                    <span>₹{product.price?.toLocaleString()}</span>
                    <span>Stock: {product.stock}</span>
                    <span>{product.category}</span>
                    <span>⭐ {product.ratings} ({product.numReviews})</span>
                  </div>
                </div>
                <div className="product-manage-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => handleEditClick(product)}>
                    <FiEdit /> Edit
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(product._id)}>
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {editingProduct && (
        <div className="modal-overlay" style={{position:'fixed', top:0, left:0, width:'100vw', height:'100vh', background:'rgba(0,0,0,0.7)', zIndex:1000, display:'flex', justifyContent:'center', alignItems:'center'}}>
          <div className="modal-content" style={{background:'var(--bg-card)', padding:'30px', borderRadius:'10px', width:'500px', maxWidth:'90%'}}>
            <h2>Edit Product</h2>
            <form onSubmit={handleEditSubmit} style={{marginTop: '20px'}}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" className="form-control" name="name" value={editData.name} onChange={(e) => setEditData({...editData, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea className="form-control" rows={3} value={editData.description} onChange={(e) => setEditData({...editData, description: e.target.value})} required />
              </div>
              <div style={{display:'flex', gap:'10px'}}>
                <div className="form-group" style={{flex:1}}>
                  <label>Price</label>
                  <input type="number" className="form-control" value={editData.price} onChange={(e) => setEditData({...editData, price: e.target.value})} required />
                </div>
                <div className="form-group" style={{flex:1}}>
                  <label>Stock</label>
                  <input type="number" className="form-control" value={editData.stock} onChange={(e) => setEditData({...editData, stock: e.target.value})} required />
                </div>
              </div>
              <div className="form-group">
                <label>New Image (optional)</label>
                <input type="file" className="form-control" accept="image/*" onChange={(e) => setEditImage(e.target.files[0])} />
              </div>
              <div style={{display:'flex', gap:'10px', marginTop:'20px'}}>
                <button type="submit" className="btn btn-primary" disabled={editSaving}>{editSaving ? 'Saving...' : 'Save Changes'}</button>
                <button type="button" className="btn btn-secondary" onClick={() => setEditingProduct(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ManageProducts;
