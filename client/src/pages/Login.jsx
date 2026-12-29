import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Scale } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/Login.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ email });
    navigate('/');
  };

  return (
    <main className="auth-page container">
      <div className="auth-card">
        <div className="auth-logo">
          <Scale size={22} />
        </div>
        <h1>Welcome back</h1>
        <p className="auth-subtitle">Sign in to your Tola demo account.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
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
              placeholder="Enter any password"
            />
          </label>
          <button type="submit" className="btn-primary auth-submit-btn">
            Login
          </button>
        </form>

        <p className="auth-switch">
          New to Tola? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </main>
  );
}