import { Link } from 'react-router-dom';
import { Scale, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-trust-strip">
        <div className="container footer-trust-grid">
          <div className="trust-item">
            <Truck size={20} />
            <div>
              <strong>Fast Pan-India Delivery</strong>
              <span>Free shipping on orders above ₹999</span>
            </div>
          </div>
          <div className="trust-item">
            <ShieldCheck size={20} />
            <div>
              <strong>Verified Quality</strong>
              <span>Balanced pricing and genuine brands</span>
            </div>
          </div>
          <div className="trust-item">
            <RefreshCw size={20} />
            <div>
              <strong>Easy 7-Day Returns</strong>
              <span>Hassle-free doorstep pickup</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-mark">
              <Scale size={18} />
            </span>
            <span>Tola</span>
          </Link>
          <p>
            Everything, measured right. A full-featured portfolio marketplace built with React,
            Vite, and modular CSS.
          </p>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <Link to="/products?category=electronics">Electronics</Link>
          <Link to="/products?category=fashion">Fashion</Link>
          <Link to="/products?category=groceries">Groceries</Link>
          <Link to="/products?category=home-kitchen">Home & Kitchen</Link>
        </div>

        <div className="footer-col">
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/signup">Create Account</Link>
          <Link to="/cart">Your Cart</Link>
          <Link to="/checkout">Checkout</Link>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <Link to="/products">All Categories</Link>
          <span>Help Centre (Demo)</span>
          <span>Shipping & Returns</span>
          <span>Privacy Policy</span>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} Tola Marketplace. Built as a React portfolio project.</span>
        </div>
      </div>
    </footer>
  );
}