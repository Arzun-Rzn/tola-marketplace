import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import '../styles/SectionHeader.css';

export default function SectionHeader({ eyebrow, title, subtitle, linkTo, linkLabel = 'View all' }) {
  return (
    <div className="section-header">
      <div className="section-header-text">
        {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {linkTo && (
        <Link to={linkTo} className="section-link">
          <span>{linkLabel}</span>
          <ArrowRight size={16} className="section-link-arrow" />
        </Link>
      )}
    </div>
  );
}