import { Link } from 'react-router-dom';
import './form.css';

export default function Homepage() {
  return (
    <div className="auth-container">
      <div className="auth-card" style={{ textAlign: 'center' }}>
        <p className="auth-eyebrow">WELCOME</p>
        <h1 className="auth-title">Get Started</h1>
        <p className="auth-subtitle">
          Sign in to your account or create a new user profile
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Link
            to="/login"
            className="auth-button"
            style={{ textDecoration: 'none' }}
          >
            Log in
          </Link>

          <Link
            to="/register"
            className="auth-button"
            style={{
              textDecoration: 'none',
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
            }}
          >
            Create new user
          </Link>
        </div>
      </div>
    </div>
  );
}
