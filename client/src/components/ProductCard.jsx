import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Truck } from 'lucide-react';
import { FALLBACK_IMAGE } from '../data/products';
import { useCart } from '../context/CartContext';
import '../styles/ProductCard.css';

export default function ProductCard({ product, onAddNotify }) {
  const { addToCart } = useCart();

  const discount =
    product.mrp && product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    if (onAddNotify) {
      onAddNotify(`Added "${product.title}" to cart`);
    }
  };

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-card-media">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        {discount > 0 && <span className="product-discount">-{discount}%</span>}
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </Link>

      <div className="product-card-body">
        <span className="product-brand">{product.brand}</span>
        <Link to={`/product/${product.id}`} className="product-title">
          {product.title}
        </Link>

        <div className="product-meta">
          <span className="product-rating">
            <Star size={13} fill="currentColor" />
            {product.rating.toFixed(1)}
          </span>
          <span className="product-reviews">({product.reviews})</span>
          <span className="product-delivery">
            <Truck size={13} />
            {product.deliveryEta}
          </span>
        </div>

        <div className="product-price-row">
          <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
          {product.mrp > product.price && (
            <span className="product-mrp">₹{product.mrp.toLocaleString('en-IN')}</span>
          )}
        </div>

        <button className="product-add-btn" onClick={handleAdd}>
          <ShoppingCart size={16} />
          <span>Add to Cart</span>
        </button>
      </div>
    </article>
  );
}