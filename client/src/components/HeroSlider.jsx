import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { heroBanners } from '../data/banners';
import { FALLBACK_IMAGE } from '../data/products';
import '../styles/HeroSlider.css';

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroBanners.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + heroBanners.length) % heroBanners.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % heroBanners.length);
  };

  const slide = heroBanners[activeIndex];

  return (
    <section className="hero-slider" aria-label="Featured promotions">
      <div className="container">
        <div className="hero-slide-card">
          <img
            src={slide.image}
            alt={slide.title}
            className="hero-slide-bg"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
          />
          <div className="hero-slide-overlay" />

          <div className="hero-slide-content">
            <span className="hero-tag" style={{ backgroundColor: slide.accent }}>
              {slide.tag}
            </span>
            <h1 className="hero-title">{slide.title}</h1>
            <p className="hero-subtitle">{slide.subtitle}</p>
            <div className="hero-actions">
              <Link to={slide.ctaLink} className="btn-primary">
                <span>{slide.ctaText}</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/products" className="hero-secondary-link">
                Browse all categories
              </Link>
            </div>
          </div>

          <button className="hero-nav-btn hero-prev" onClick={goPrev} aria-label="Previous slide">
            <ChevronLeft size={22} />
          </button>
          <button className="hero-nav-btn hero-next" onClick={goNext} aria-label="Next slide">
            <ChevronRight size={22} />
          </button>

          <div className="hero-dots" role="tablist" aria-label="Slide indicators">
            {heroBanners.map((item, idx) => (
              <button
                key={item.id}
                className={`hero-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}