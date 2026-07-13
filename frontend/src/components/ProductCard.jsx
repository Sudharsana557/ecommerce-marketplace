import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiStar, FiBox } from 'react-icons/fi';
import './ProductCard.css';

const ProductCard = ({ product, index = 0 }) => {
  const { user } = useAuth();
  const { addToCart } = useCart();

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FiStar
          key={i}
          className={i <= Math.round(rating) ? '' : 'empty'}
          fill={i <= Math.round(rating) ? 'currentColor' : 'none'}
          size={14}
        />
      );
    }
    return stars;
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link to={`/products/${product._id}`} className="product-card" style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="product-card-image">
        {product.image ? (
          <img src={`http://localhost:5000${product.image}`} alt={product.name} />
        ) : (
          <FiBox className="placeholder-icon" />
        )}
        <span className="product-card-category">{product.category}</span>
      </div>

      <div className="product-card-body">
        {product.vendor?.name && (
          <div className="product-card-vendor">by {product.vendor.name}</div>
        )}
        <h3 className="product-card-name">{product.name}</h3>

        <div className="product-card-rating">
          <div className="stars">{renderStars(product.ratings)}</div>
          <span className="count">({product.numReviews})</span>
        </div>

        <div className="product-card-bottom">
          <div className="product-card-price">
            ₹{product.price?.toLocaleString()} <span>INR</span>
          </div>

          {user?.role === 'customer' && (
            product.stock > 0 ? (
              <button className="btn-add-cart" onClick={handleAddToCart}>
                <FiShoppingCart size={14} /> Add
              </button>
            ) : (
              <span className="out-of-stock">Out of Stock</span>
            )
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
