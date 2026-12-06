import { Link } from 'react-router-dom';
import './form.css';
import { AuthLayout } from '../components/Authlayout';

export default function Homepage() {
  return (
    <AuthLayout eyebrow='WELCOME' title='Get Started' subtitle='Sign in to your account or create a new user profile'>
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
    </AuthLayout>
  );
}
