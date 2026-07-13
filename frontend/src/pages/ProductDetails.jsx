import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import { FiShoppingCart, FiStar, FiBox, FiMinus, FiPlus } from 'react-icons/fi';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { addToCart, clearCart } = useCart();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviewMsg, setReviewMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchProduct();
    fetchReviews();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data } = await API.get(`/products/${id}`);
      setProduct(data.product);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const { data } = await API.get(`/reviews/${id}`);
      setReviews(data.reviews);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    // Clear existing cart, add only this item, then redirect to checkout
    clearCart();
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (rating === 0) { setReviewMsg('Please select a rating'); return; }
    setSubmitting(true);
    try {
      await API.post(`/reviews/${id}`, { rating, comment });
      setReviewMsg('Review added!');
      setRating(0);
      setComment('');
      fetchReviews();
      fetchProduct();
    } catch (err) {
      setReviewMsg(err.response?.data?.message || 'Error adding review');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (r) => {
    return [...Array(5)].map((_, i) => (
      <FiStar key={i} className={i < Math.round(r) ? '' : 'empty'} fill={i < Math.round(r) ? 'currentColor' : 'none'} size={16} />
    ));
  };

  if (loading) return <div className="page-container"><Loader /></div>;
  if (!product) return <div className="page-container"><div className="container"><div className="empty-state"><h3>Product not found</h3></div></div></div>;

  return (
    <div className="page-container product-details">
      <div className="container">
        <div className="product-details-grid">
          <div className="product-image-section">
            {product.image ? (
              <img src={`http://localhost:5000${product.image}`} alt={product.name} />
            ) : (
              <FiBox className="placeholder" size={80} />
            )}
          </div>

          <div className="product-info-section">
            <span className="category-tag">{product.category}</span>
            <h1>{product.name}</h1>

            <div className="product-meta">
              <div className="product-rating">
                <div className="stars">{renderStars(product.ratings)}</div>
                <span className="count">{product.ratings} ({product.numReviews} reviews)</span>
              </div>
              <div className="product-vendor">
                Sold by <span>{product.vendor?.name}</span>
              </div>
            </div>

            <div className="product-price-box">
              <div className="product-price">₹{product.price?.toLocaleString()}</div>
              <div className={`product-stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                {product.stock > 0 ? `✓ In Stock (${product.stock} available)` : '✗ Out of Stock'}
              </div>
            </div>

            <p className="product-description">{product.description}</p>

            {user?.role === 'customer' && product.stock > 0 && (
              <>
                <div className="quantity-selector">
                  <label>Quantity:</label>
                  <div className="quantity-controls">
                    <button onClick={() => setQuantity(q => Math.max(1, q - 1))}><FiMinus /></button>
                    <span>{quantity}</span>
                    <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}><FiPlus /></button>
                  </div>
                </div>

                <div className="product-actions" style={{ display: 'flex', gap: '16px' }}>
                  <button className="btn btn-secondary btn-lg" onClick={handleAddToCart} style={{ flex: 1 }}>
                    <FiShoppingCart /> Add to Cart
                  </button>
                  <button className="btn btn-primary btn-lg" onClick={handleBuyNow} style={{ flex: 1 }}>
                    Buy Now
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="reviews-section">
          <h2>Customer Reviews ({reviews.length})</h2>

          {user && user.role === 'customer' && (
            <div className="review-form">
              <h3>Write a Review</h3>
              {reviewMsg && <div className="alert alert-info">{reviewMsg}</div>}
              <form onSubmit={handleSubmitReview}>
                <div className="rating-input">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button key={star} type="button" className={star <= rating ? 'active' : ''} onClick={() => setRating(star)}>
                      <FiStar fill={star <= rating ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                </div>
                <div className="form-group">
                  <textarea
                    className="form-control"
                    rows={3}
                    placeholder="Write your review..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>
          )}

          <div className="reviews-list">
            {reviews.length === 0 ? (
              <div className="empty-state"><p>No reviews yet. Be the first to review!</p></div>
            ) : (
              reviews.map(review => (
                <div key={review._id} className="review-card">
                  <div className="review-header">
                    <div className="review-user">
                      <div className="review-avatar">{review.user?.name?.charAt(0)}</div>
                      <div>
                        <div className="review-name">{review.user?.name}</div>
                        <div className="stars" style={{ fontSize: '0.8rem' }}>{renderStars(review.rating)}</div>
                      </div>
                    </div>
                    <div className="review-date">{new Date(review.createdAt).toLocaleDateString()}</div>
                  </div>
                  <p className="review-comment">{review.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
