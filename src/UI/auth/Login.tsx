import { useNavigate, Link } from "react-router";
import { useState } from 'react';
import './form.css'
import { AuthLayout } from "../components/Authlayout";
import { FormInput } from "../components/Forminputs";

interface LoginFormProps {
  onSubmit(login: { email: string; role: string }): void
}



export default function LoginForm({ onSubmit }: LoginFormProps) {
  const navigate = useNavigate()
  const [email, setEmail] = useState<string>('')
  const [message, setMessage] = useState<string>('')
  const [password, setPassword] = useState('')
  async function Email_check() {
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

  async function handleGoogleSignin() {
    const res = await window.pageAPI.googleSignin();
    if (!res) return;

    if (res.found) {
      navigate('/dashboard');
    } else {
      navigate('/register', {
        state: {
          message: 'No Email found',
          email: res.email,
          name: res.name,
        },
      });
    }
  }
  return (
    <AuthLayout eyebrow="ACCOUNT ACCESS" title="Log in" subtitle="Write email and password">
      <form className="auth-form" onSubmit={handleSubmit}>
        <FormInput
          label="Email: "
          type="string"
          placeholder="Email"
          value={email}
          onChange={(value: string) => setEmail(value)}
          onBlur={Email_check}
          msg={message}
          required
        />
        <FormInput
          label="Password: "
          type="password"
          id="password"
          placeholder="Password"
          value={password}
          onChange={setPassword}
          required
          autoComplete="current-password"
        />
        <button className="auth-button" id='signin-btn' type='submit'>Sign In</button>
      </form>

      <div className="auth-divider">
        <span>or</span>
      </div>

      <button type="button" className="google-button" onClick={handleGoogleSignin}>
        Continue with Google
      </button>

      <p className="auth-footer">
        Need an account?{' '}
        <Link className="auth-link" to="/register">
          Create new user
        </Link>
      </p>
    </AuthLayout>
  )
}