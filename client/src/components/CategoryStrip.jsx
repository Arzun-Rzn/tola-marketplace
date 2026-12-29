import { Link } from 'react-router-dom';
import {
  Smartphone,
  Shirt,
  ShoppingBasket,
  Sofa,
  Sparkles,
  BookOpen,
  Dumbbell,
  Gamepad2,
  Microwave,
  PenTool,
} from 'lucide-react';
import { categories } from '../data/categories';
import '../styles/CategoryStrip.css';

const ICON_MAP = {
  Smartphone,
  Shirt,
  ShoppingBasket,
  Sofa,
  Sparkles,
  BookOpen,
  Dumbbell,
  Gamepad2,
  Microwave,
  PenTool,
};

export default function CategoryStrip() {
  return (
    <section className="category-strip-wrapper" aria-label="Shop by category">
      <div className="container">
        <div className="category-strip">
          {categories.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || ShoppingBasket;
            return (
              <Link
                key={cat.id}
                to={`/products?category=${cat.slug}`}
                className="category-pill"
              >
                <span className="category-icon-box">
                  <Icon size={20} />
                </span>
                <span className="category-name">{cat.name}</span>
                <span className="category-badge">{cat.badge}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}