import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap, PackageCheck } from 'lucide-react';
import CategoryStrip from '../components/CategoryStrip';
import HeroSlider from '../components/HeroSlider';
import SectionHeader from '../components/SectionHeader';
import ProductCard from '../components/ProductCard';
import Toast from '../components/Toast';
import { products, FALLBACK_IMAGE } from '../data/products';
import { midBanners } from '../data/banners';
import { categories } from '../data/categories';
import '../styles/Home.css';

const SHOWCASE_VISUALS = {
  electronics: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
  fashion: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80',
  groceries: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
  'home-kitchen': 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80',
  beauty: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80',
  books: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
};

export default function Home() {
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    window.clearTimeout(window.__tolaToastTimer);
    window.__tolaToastTimer = window.setTimeout(() => setToastMessage(''), 2600);
  };

  const trendingDeals = useMemo(() => products.slice(0, 4), []);
  const pantryAndEssentials = useMemo(
    () => products.filter((p) => ['groceries', 'home-kitchen', 'stationery', 'beauty'].includes(p.category)),
    []
  );
  const topRated = useMemo(
    () => [...products].sort((a, b) => b.rating - a.rating).slice(0, 4),
    []
  );
  const showcaseCategories = useMemo(
    () => categories.filter((cat) => Boolean(SHOWCASE_VISUALS[cat.id])),
    []
  );

  return (
    <main className="home-page">
      <CategoryStrip />
      <HeroSlider />

      {/* Quick Value Highlights */}
      <section className="container home-section">
        <div className="highlights-grid">
          <div className="highlight-card">
            <Zap size={20} />
            <div>
              <strong>Same-Day & Express</strong>
              <span>Eligible items across metro PIN codes</span>
            </div>
          </div>
          <div className="highlight-card">
            <PackageCheck size={20} />
            <div>
              <strong>Guest-Friendly Cart</strong>
              <span>Add items right away, sign in only if you want</span>
            </div>
          </div>
          <div className="highlight-card">
            <Sparkles size={20} />
            <div>
              <strong>Honest Unit Pricing</strong>
              <span>Transparent ₹ totals & instant cart savings</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Deals */}
      <section className="container home-section">
        <SectionHeader
          eyebrow="Hot Right Now"
          title="Trending Deals Across Tola"
          subtitle="High-demand tech, footwear, and everyday picks."
          linkTo="/products"
          linkLabel="Shop all products"
        />
        <div className="products-grid-4">
          {trendingDeals.map((product) => (
            <ProductCard key={product.id} product={product} onAddNotify={showToast} />
          ))}
        </div>
      </section>

      {/* Visual Department Showcase */}
      <section className="container home-section">
        <SectionHeader
          eyebrow="Departments"
          title="Explore Every Aisle"
          subtitle="Jump straight into curated collections."
          linkTo="/products"
          linkLabel="Full catalogue"
        />
        <div className="showcase-grid">
          {showcaseCategories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="showcase-card"
            >
              <img
                src={SHOWCASE_VISUALS[cat.id]}
                alt={cat.name}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
              <div className="showcase-overlay" />
              <div className="showcase-content">
                <span className="showcase-badge">{cat.badge}</span>
                <h3>{cat.name}</h3>
                <span className="showcase-cta">
                  Shop now <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Mid-Page Promo Banners */}
      <section className="container home-section">
        <div className="mid-banners-grid">
          {midBanners.map((banner, idx) => (
            <div
              key={banner.id}
              className={`mid-banner ${idx === 1 ? 'mid-banner-teal' : ''}`}
            >
              <span className="mid-banner-badge">{banner.badge}</span>
              <h3>{banner.title}</h3>
              <p>{banner.description}</p>
              <Link to={banner.link} className="btn-primary">
                <span>Explore</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Essentials & Pantry */}
      <section className="container home-section">
        <SectionHeader
          eyebrow="Everyday Restock"
          title="Kitchen, Pantry & Desk Essentials"
          subtitle="Small restocks and big upgrades in one cart."
          linkTo="/products?category=groceries"
          linkLabel="See essentials"
        />
        <div className="products-grid-4">
          {pantryAndEssentials.map((product) => (
            <ProductCard key={product.id} product={product} onAddNotify={showToast} />
          ))}
        </div>
      </section>

      {/* Top Rated */}
      <section className="container home-section">
        <SectionHeader
          eyebrow="Community Picks"
          title="Highest Rated by Shoppers"
          subtitle="Consistently reviewed for build quality and value."
          linkTo="/products"
          linkLabel="View all"
        />
        <div className="products-grid-4">
          {topRated.map((product) => (
            <ProductCard key={product.id} product={product} onAddNotify={showToast} />
          ))}
        </div>
      </section>

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </main>
  );
}