import { CheckCircle2, X } from 'lucide-react';
import '../styles/Toast.css';

export default function Toast({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="toast-container" role="status" aria-live="polite">
      <div className="toast-card">
        <CheckCircle2 size={18} className="toast-icon" />
        <span className="toast-text">{message}</span>
        <button className="toast-close" onClick={onClose} aria-label="Dismiss notification">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}