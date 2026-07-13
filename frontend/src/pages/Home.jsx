import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import API from '../api/axios';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { FiSearch, FiArrowRight, FiTrendingUp } from 'react-icons/fi';
import './Home.css';

const categories = [
  { name: 'Electronics', icon: '💻' },
  { name: 'Clothing', icon: '👕' },
  { name: 'Home & Garden', icon: '🏡' },
  { name: 'Sports', icon: '⚽' },
  { name: 'Books', icon: '📚' },
  { name: 'Toys', icon: '🧸' },
  { name: 'Health & Beauty', icon: '💄' },
  { name: 'Automotive', icon: '🚗' },
  { name: 'Food & Beverages', icon: '🍕' },
  { name: 'Other', icon: '📦' }
];

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchProducts();
  }, [category, sort, page]);

  const fetchProducts = async (searchTerm = search) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (category) params.append('category', category);
      if (sort) params.append('sort', sort);
      params.append('page', page);

      const { data } = await API.get(`/products?${params.toString()}`);
      setProducts(data.products);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchProducts(search);
  };

  const handleCategoryClick = (cat) => {
    setCategory(category === cat ? '' : cat);
    setPage(1);
  };

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="home-hero">
        <div className="container">
          <div className="hero-badge">
            <FiTrendingUp /> Trending Now
          </div>
          <h1>
            Discover Amazing<br />
            <span className="gradient-text">Products Online</span>
          </h1>
          <p className="hero-subtitle">
            Your one-stop marketplace connecting you with trusted vendors. 
            Browse thousands of products across multiple categories.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started <FiArrowRight />
            </Link>
            <a href="#products" className="btn btn-secondary btn-lg">
              Browse Products
            </a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-value">10K+</div>
              <div className="hero-stat-label">Products</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">500+</div>
              <div className="hero-stat-label">Vendors</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">50K+</div>
              <div className="hero-stat-label">Customers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="home-categories">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
          </div>
          <div className="categories-grid">
            {categories.map(cat => (
              <div
                key={cat.name}
                className={`category-card ${category === cat.name ? 'active' : ''}`}
                onClick={() => handleCategoryClick(cat.name)}
                style={category === cat.name ? { borderColor: 'var(--primary)', background: 'rgba(124,58,237,0.1)' } : {}}
              >
                <div className="icon">{cat.icon}</div>
                <div className="name">{cat.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="home-products" id="products">
        <div className="container">
          <div className="section-header">
            <h2>{category || 'All Products'}</h2>
          </div>

          {/* Filters */}
          <form className="filters-bar" onSubmit={handleSearch}>
            <input
              type="text"
              className="search-input"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              <FiSearch /> Search
            </button>
            <select
              className="filter-select"
              value={sort}
              onChange={(e) => { setSort(e.target.value); setPage(1); }}
            >
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low → High</option>
              <option value="price_desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </form>

          {loading ? (
            <Loader />
          ) : products.length === 0 ? (
            <div className="empty-state">
              <div className="icon">🔍</div>
              <h3>No Products Found</h3>
              <p>Try adjusting your search or filter criteria.</p>
            </div>
          ) : (
            <>
              <div className="products-grid">
                {products.map((product, index) => (
                  <ProductCard key={product._id} product={product} index={index} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                  >
                    Previous
                  </button>
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i + 1}
                      className={page === i + 1 ? 'active' : ''}
                      onClick={() => setPage(i + 1)}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
