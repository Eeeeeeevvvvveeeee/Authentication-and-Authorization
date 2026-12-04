import { useNavigate, Link } from "react-router";
import { useState } from 'react';
import './form.css'

interface LoginFormProps {
  onSubmit(login: { email: string; role: string }): void
}



export default function LoginForm({ onSubmit }: LoginFormProps) {
  const navigate = useNavigate()
  const [email, setEmail] = useState<string>('')
  const [message, setMessage] = useState<string>('')
  const [password, setPassword] = useState('')
  async function Email_check() {
    if (!email) {
      return setMessage('Enter an Email')
    }

    const result = await window.pageAPI.checkEmail(email);
    setMessage(result)
  }
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const result = await window.pageAPI.SignIn({ email, password })
    if (result) {
      onSubmit(result)
      console.log('User Registered Successfully')
      navigate('/dashboard')

    }
    else {
      console.log('Invalid !')
    }
  }
  return (
    <div className="auth-container">
      <div className="auth-card">
        <p className="auth-eyebrow">ACCOUNT ACCESS</p>
        <h1 className="auth-title">Log in</h1>
        <p className="auth-subtitle">Write email and password</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label> Email: </label>
          <input
            className="auth-input"
            type='string'
            placeholder='Email'
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEmail(e.target.value)}
            onBlur={Email_check}
            required
          />
          <p id='msg'>{message}</p>
          <label>Password: </label>
          <input
            className="auth-input"
            placeholder='Password'
            id='password'
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setPassword((e.target.value))}
            required
            autoComplete='current-password'
          />
          <button className="auth-button" id='signin-btn' type='submit'>Sign In</button>
        </form>

        <p className="auth-footer">
          Need an account?{' '}
          <Link className="auth-link" to="/register">
            Create new user
          </Link></p>
          <div className="auth-divider">
  <span>or</span>
</div>

<button
  type="button"
  className="google-button"
  onClick={async () => {
    const res = await window.pageAPI.googleSignin();
    if (!res) return;

    if (res.found) {
      navigate('/dashboard');
    } else {
      navigate('/register', {
        state: {
          message: 'No Gmail found',
          email: res.email,
          name: res.name,
        },
      });
    }
  }}
>
  <span>Continue with Google</span>
</button>
      </div>
    </div>
  )
}