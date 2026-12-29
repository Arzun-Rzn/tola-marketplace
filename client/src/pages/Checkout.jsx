import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import '../styles/Checkout.css';

export default function Checkout() {
  const { items, subtotal, deliveryFee, grandTotal, clearCart } = useCart();
  const { user, recordOrder } = useAuth();

  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'upi',
  });
  const [placedOrder, setPlacedOrder] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    const order = recordOrder({
      ...form,
      items,
      total: grandTotal,
    });
    setPlacedOrder(order);
    clearCart();
  };

  if (placedOrder) {
    return (
      <main className="container checkout-success">
        <CheckCircle2 size={54} className="success-icon" />
        <h1>Order Confirmed!</h1>
        <p>
          Order <strong>{placedOrder.id}</strong> has been placed for{' '}
          <strong>₹{placedOrder.total.toLocaleString('en-IN')}</strong>.
        </p>
        <p className="checkout-note">
          This is a demo portfolio checkout—no real payment was charged.
        </p>
        <div className="success-actions">
          <Link to="/products" className="btn-primary">
            Continue Shopping
          </Link>
          <Link to="/" className="btn-outline">
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="container checkout-success">
        <h1>Nothing to check out</h1>
        <p>Add a few items to your cart first.</p>
        <Link to="/products" className="btn-primary">
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="container checkout-page">
      <h1>Checkout</h1>
      <p className="checkout-subtitle">
        <Lock size={14} /> Demo frontend checkout — no real payment required.
      </p>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Shipping Details</h2>

          <div className="form-row-2">
            <label>
              Full Name
              <input
                name="fullName"
                required
                value={form.fullName}
                onChange={handleChange}
                placeholder="Aarav Sharma"
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="aarav@example.com"
              />
            </label>
          </div>

          <div className="form-row-2">
            <label>
              Phone Number
              <input
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="98765 43210"
              />
            </label>
            <label>
              PIN Code
              <input
                name="pincode"
                required
                value={form.pincode}
                onChange={handleChange}
                placeholder="500001"
              />
            </label>
          </div>

          <label>
            Street Address
            <input
              name="address"
              required
              value={form.address}
              onChange={handleChange}
              placeholder="Flat / House No., Area, Landmark"
            />
          </label>

          <label>
            City
            <input
              name="city"
              required
              value={form.city}
              onChange={handleChange}
              placeholder="Hyderabad"
            />
          </label>

          <h2>Payment Method</h2>
          <div className="payment-options">
            {[
              { id: 'upi', label: 'UPI (GPay / PhonePe)' },
              { id: 'card', label: 'Credit / Debit Card' },
              { id: 'cod', label: 'Cash on Delivery' },
            ].map((method) => (
              <label
                key={method.id}
                className={`payment-option ${form.paymentMethod === method.id ? 'active' : ''}`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.id}
                  checked={form.paymentMethod === method.id}
                  onChange={handleChange}
                />
                <span>{method.label}</span>
              </label>
            ))}
          </div>

          <button type="submit" className="btn-primary checkout-submit-btn">
            Place Order • ₹{grandTotal.toLocaleString('en-IN')}
          </button>
        </form>

        <aside className="checkout-summary">
          <h2>Order Summary</h2>
          <div className="checkout-items">
            {items.map((item) => (
              <div key={item.id} className="checkout-item-row">
                <span>
                  {item.title} × {item.quantity}
                </span>
                <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
              </div>
            ))}
          </div>
          <div className="summary-divider" />
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal.toLocaleString('en-IN')}</span>
          </div>
          <div className="summary-row">
            <span>Delivery</span>
            <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>₹{grandTotal.toLocaleString('en-IN')}</span>
          </div>
          <p className="checkout-eta">
            <Truck size={15} /> Fast dispatch from nearest Tola hub
          </p>
        </aside>
      </div>
    </main>
  );
}