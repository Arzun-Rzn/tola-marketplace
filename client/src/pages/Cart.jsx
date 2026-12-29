import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FALLBACK_IMAGE } from '../data/products';
import '../styles/Cart.css';

export default function Cart() {
  const {
    items,
    totalItems,
    subtotal,
    savings,
    deliveryFee,
    grandTotal,
    freeDeliveryThreshold,
    amountLeftForFreeDelivery,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <main className="container cart-empty">
        <div className="cart-empty-icon">
          <ShoppingBag size={40} />
        </div>
        <h1>Your cart is empty</h1>
        <p>Add items from Tola to see them here—no login required.</p>
        <Link to="/products" className="btn-primary">
          <span>Start Shopping</span>
          <ArrowRight size={17} />
        </Link>
      </main>
    );
  }

  const freeProgress = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);

  return (
    <main className="container cart-page">
      <div className="cart-header">
        <div>
          <h1>Your Cart ({totalItems})</h1>
          <p>Items are saved automatically in your browser.</p>
        </div>
        <button className="cart-clear-btn" onClick={clearCart}>
          <Trash2 size={15} />
          <span>Clear cart</span>
        </button>
      </div>

      <div className="cart-layout">
        <section className="cart-items-list">
          <div className="delivery-banner">
            <div className="delivery-banner-text">
              <Truck size={18} />
              {amountLeftForFreeDelivery === 0 ? (
                <span>
                  You unlocked <strong>FREE delivery</strong> on this order.
                </span>
              ) : (
                <span>
                  Add <strong>₹{amountLeftForFreeDelivery.toLocaleString('en-IN')}</strong> more for{' '}
                  <strong>FREE delivery</strong>.
                </span>
              )}
            </div>
            <div className="delivery-progress-track">
              <div className="delivery-progress-fill" style={{ width: `${freeProgress}%` }} />
            </div>
          </div>

          {items.map((item) => (
            <article key={item.id} className="cart-item-card">
              <Link to={`/product/${item.id}`} className="cart-item-img">
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
              </Link>

              <div className="cart-item-info">
                <span className="cart-item-brand">{item.brand}</span>
                <Link to={`/product/${item.id}`} className="cart-item-title">
                  {item.title}
                </Link>
                <span className="cart-item-eta">Estimated delivery: {item.deliveryEta}</span>

                <div className="cart-item-controls">
                  <div className="cart-qty">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    className="cart-remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={14} />
                    <span>Remove</span>
                  </button>
                </div>
              </div>

              <div className="cart-item-pricing">
                <span className="cart-line-total">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </span>
                {item.mrp > item.price && (
                  <span className="cart-line-mrp">
                    ₹{(item.mrp * item.quantity).toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            </article>
          ))}
        </section>

        <aside className="cart-summary-card">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal ({totalItems} items)</span>
            <span>₹{subtotal.toLocaleString('en-IN')}</span>
          </div>
          {savings > 0 && (
            <div className="summary-row summary-savings">
              <span>Discount savings</span>
              <span>-₹{savings.toLocaleString('en-IN')}</span>
            </div>
          )}
          <div className="summary-row">
            <span>Delivery</span>
            <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>₹{grandTotal.toLocaleString('en-IN')}</span>
          </div>

          <Link to="/checkout" className="btn-primary cart-checkout-btn">
            <span>Proceed to Checkout</span>
            <ArrowRight size={17} />
          </Link>
          <Link to="/products" className="cart-continue-link">
            Continue shopping
          </Link>
        </aside>
      </div>
    </main>
  );
}