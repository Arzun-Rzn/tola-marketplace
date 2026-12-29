import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Scale } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/Signup.css';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    signup({ name, email });
    navigate('/');
  };

  return (
    <main className="signup-page container">
      <div className="signup-card">
        <div className="signup-logo">
          <Scale size={22} />
        </div>
        <h1>Create your account</h1>
        <p className="signup-subtitle">Join Tola to track demo orders and faster checkout.</p>

        <form className="signup-form" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </label>
          <label>
            Email Address
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
            />
          </label>
          <button type="submit" className="btn-primary signup-submit-btn">
            Sign Up
          </button>
        </form>

        <p className="signup-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </main>
  );
}