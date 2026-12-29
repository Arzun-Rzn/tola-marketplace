import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Toast from '../components/Toast';
import { FALLBACK_IMAGE, getProductById, products } from '../data/products';
import { useCart } from '../context/CartContext';
import '../styles/ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = useMemo(() => getProductById(id), [id]);
  const [quantity, setQuantity] = useState(1);
  const [toastMessage, setToastMessage] = useState('');

  const related = useMemo(() => {
    if (!product) return [];
    const sameCat = products.filter((p) => p.category === product.category && p.id !== product.id);
    const others = products.filter((p) => p.id !== product.id && p.category !== product.category);
    return [...sameCat, ...others].slice(0, 4);
  }, [product]);

  const showToast = (msg) => {
    setToastMessage(msg);
    window.clearTimeout(window.__tolaToastTimer);
    window.__tolaToastTimer = window.setTimeout(() => setToastMessage(''), 2600);
  };

  if (!product) {
    return (
      <main className="container detail-not-found">
        <h1>Product not found</h1>
        <p>This item may have been removed or the link is incorrect.</p>
        <Link to="/products" className="btn-primary">
          Browse All Products
        </Link>
      </main>
    );
  }

  const discount =
    product.mrp && product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  const handleAdd = () => {
    addToCart(product, quantity);
    showToast(`Added ${quantity} × "${product.title}" to cart`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <main className="detail-page container">
      <Link to="/products" className="detail-back-link">
        <ArrowLeft size={16} />
        <span>Back to products</span>
      </Link>

      <div className="detail-grid">
        <div className="detail-media-card">
          {product.badge && <span className="detail-badge">{product.badge}</span>}
          <img
            src={product.image}
            alt={product.title}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
          />
        </div>

        <div className="detail-info">
          <span className="detail-brand">{product.brand}</span>
          <h1 className="detail-title">{product.title}</h1>

          <div className="detail-rating-row">
            <span className="detail-rating-pill">
              <Star size={14} fill="currentColor" />
              {product.rating.toFixed(1)}
            </span>
            <span className="detail-reviews">{product.reviews.toLocaleString('en-IN')} reviews</span>
          </div>

          <div className="detail-price-box">
            <span className="detail-price">₹{product.price.toLocaleString('en-IN')}</span>
            {product.mrp > product.price && (
              <>
                <span className="detail-mrp">₹{product.mrp.toLocaleString('en-IN')}</span>
                <span className="detail-discount">{discount}% off</span>
              </>
            )}
          </div>

          <p className="detail-description">{product.description}</p>

          {product.specs && product.specs.length > 0 && (
            <ul className="detail-specs">
              {product.specs.map((spec) => (
                <li key={spec}>
                  <Check size={15} />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="detail-actions">
            <div className="qty-picker" aria-label="Quantity selector">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>

            <button className="btn-primary detail-add-btn" onClick={handleAdd}>
              <ShoppingCart size={18} />
              <span>Add to Cart</span>
            </button>

            <button className="btn-outline" onClick={handleBuyNow}>
              Buy Now
            </button>
          </div>

          <div className="detail-guarantees">
            <div>
              <Truck size={18} />
              <span>
                Estimated delivery: <strong>{product.deliveryEta}</strong>
              </span>
            </div>
            <div>
              <ShieldCheck size={18} />
              <span>7-day easy replacement & verified quality</span>
            </div>
          </div>
        </div>
      </div>

      <section className="detail-related">
        <h2>You might also like</h2>
        <div className="detail-related-grid">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} onAddNotify={showToast} />
          ))}
        </div>
      </section>

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </main>
  );
}