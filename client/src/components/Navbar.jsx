import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Scale, Search, ShoppingBag, User, LogOut, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

export default function Navbar() {
  const [query, setQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" onClick={() => setMobileMenuOpen(false)}>
          <span className="logo-mark">
            <Scale size={20} />
          </span>
          <span className="logo-wordmark">Tola</span>
        </Link>

        <form className="navbar-search" onSubmit={handleSearch}>
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search electronics, fashion, groceries, books..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search products"
          />
          <button type="submit" className="search-submit">
            Search
          </button>
        </form>

        <nav className="navbar-actions">
          <Link to="/products" className="nav-text-link">
            Explore
          </Link>

          {isAuthenticated ? (
            <div className="nav-user-group">
              <span className="nav-user-pill">
                <User size={16} />
                <span>{user.name}</span>
              </span>
              <button className="nav-logout-btn" onClick={logout} title="Logout">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="nav-text-link nav-login-link">
              <User size={17} />
              <span>Login</span>
            </Link>
          )}

          <Link to="/cart" className="nav-cart-btn" aria-label={`Cart with ${totalItems} items`}>
            <ShoppingBag size={19} />
            <span className="nav-cart-label">Cart</span>
            {totalItems > 0 && <span className="nav-cart-badge">{totalItems}</span>}
          </Link>

          <button
            className="nav-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </div>

      {mobileMenuOpen && (
        <div className="navbar-mobile-drawer">
          <form className="navbar-search mobile-search" onSubmit={handleSearch}>
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="search-submit">
              Go
            </button>
          </form>
          <div className="mobile-links">
            <Link to="/products" onClick={() => setMobileMenuOpen(false)}>
              Explore All Products
            </Link>
            <Link to="/cart" onClick={() => setMobileMenuOpen(false)}>
              Cart ({totalItems})
            </Link>
            {isAuthenticated ? (
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
              >
                Logout ({user.name})
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  Login
                </Link>
                <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}