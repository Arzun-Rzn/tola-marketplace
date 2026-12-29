import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, SearchX, RotateCcw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Toast from '../components/Toast';
import { categories } from '../data/categories';
import { filterProducts } from '../data/products';
import '../styles/Products.css';

const PRICE_CEILING = 10000;

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialQuery);
  const [maxPrice, setMaxPrice] = useState(PRICE_CEILING);
  const [sortBy, setSortBy] = useState('featured');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    setCategory(searchParams.get('category') || 'all');
    setSearch(searchParams.get('q') || '');
  }, [searchParams]);

  const showToast = (msg) => {
    setToastMessage(msg);
    window.clearTimeout(window.__tolaToastTimer);
    window.__tolaToastTimer = window.setTimeout(() => setToastMessage(''), 2600);
  };

  const results = useMemo(
    () => filterProducts({ category, search, maxPrice, sortBy }),
    [category, search, maxPrice, sortBy]
  );

  const updateUrlParams = (nextCategory, nextQuery) => {
    const params = {};
    if (nextCategory && nextCategory !== 'all') params.category = nextCategory;
    if (nextQuery && nextQuery.trim()) params.q = nextQuery.trim();
    setSearchParams(params);
  };

  const handleCategoryChange = (slug) => {
    setCategory(slug);
    updateUrlParams(slug, search);
  };

  const handleReset = () => {
    setCategory('all');
    setSearch('');
    setMaxPrice(PRICE_CEILING);
    setSortBy('featured');
    setSearchParams({});
  };

  const activeCategoryLabel =
    category === 'all'
      ? 'All Products'
      : categories.find((c) => c.slug === category)?.name || category;

  return (
    <main className="products-page container">
      <div className="products-topbar">
        <div>
          <h1 className="products-heading">{activeCategoryLabel}</h1>
          <p className="products-count">
            {results.length} {results.length === 1 ? 'item' : 'items'} found
            {search.trim() ? ` for "${search.trim()}"` : ''}
          </p>
        </div>

        <div className="products-sort">
          <label htmlFor="sort-select">Sort by:</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="rating">Highest Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="products-layout">
        <aside className="filters-sidebar">
          <div className="filters-header">
            <SlidersHorizontal size={17} />
            <span>Filters</span>
            <button className="filters-reset-btn" onClick={handleReset}>
              <RotateCcw size={14} /> Reset
            </button>
          </div>

          <div className="filter-group">
            <h3>Category</h3>
            <div className="filter-category-list">
              <button
                className={`filter-cat-btn ${category === 'all' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('all')}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`filter-cat-btn ${category === cat.slug ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(cat.slug)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h3>Max Price: ₹{maxPrice.toLocaleString('en-IN')}</h3>
            <input
              type="range"
              min="500"
              max={PRICE_CEILING}
              step="250"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="filter-range"
            />
            <div className="filter-range-labels">
              <span>₹500</span>
              <span>₹{PRICE_CEILING.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </aside>

        <section className="products-results">
          {results.length === 0 ? (
            <div className="products-empty">
              <SearchX size={42} />
              <h2>No matching items</h2>
              <p>Try clearing your search term, raising the max price, or picking another category.</p>
              <button className="btn-primary" onClick={handleReset}>
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} onAddNotify={showToast} />
              ))}
            </div>
          )}
        </section>
      </div>

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </main>
  );
}