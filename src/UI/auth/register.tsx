import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom";
import './form.css'

interface RegisterOrderProps {
    onSubmit(register: { name: string; email: string; password: any; role: string }): void
}

export default function Register({ onSubmit }: RegisterOrderProps) {
    const location = useLocation()
    const [name, setName] = useState(location.state?.name || '')
    const [email, setEmail] = useState(location.state?.email || '')
    const [password, setPassword] = useState('')
    const [role, setRole] = useState('')
    const [attempt, setAttempt] = useState(0)
    const navigate = useNavigate()
    const googleMessage: string | undefined = location.state?.message;
    function handleNavigate() {
        navigate('/login')
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (attempt >= 5) {
            alert(`change email id Attempts: ${attempt}`)
            return
        }
        const result = await window.pageAPI.Register({ name, email, password, role })
        if (result) {
            onSubmit({ name, email, password, role })
        } else {
            setAttempt((count) => (count + 1))
            console.log('User Already Exists ')
        }
    }
    return (
        <div className="auth-container">
            <div className="auth-card">
                <p className="auth-eyebrow">New Account</p>
                <h1 className="auth-title">Create an account</h1>
                <p className="auth-subtitle">Enter your details!</p>
                {googleMessage && (
                    <p style={{ color: '#dc2626', fontSize: '0.85rem', marginBottom: '1rem' }}>
                        {googleMessage}
                    </p>
                )}
                <form className="auth-form" onSubmit={handleSubmit}>
                    <label>Name: </label>
                    <input
                        className="auth-input"
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setName(e.target.value)}
                        required
                    />
                    <label>Email: </label>
                    <input
                        className="auth-input"
                        placeholder="Email"
                        value={email}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>{
                            setEmail(e.target.value), setAttempt(0)}}
                        required
                    />
                    <label>Password: </label>
                    <input
                        className="auth-input"
                        placeholder="Password"
                        value={password}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setPassword(e.target.value)}
                        required
                    />
                    <label>Role: </label>
                    <input
                        className="auth-input"
                        placeholder="Role"
                        value={role}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setRole(e.target.value)}
                        required
                    />
                    <button className="auth-button" type="submit" id="Register">Register</button>
                    <button className="auth-button" type="button" id="signin-btn" onClick={handleNavigate}>Login</button>
                </form>
            </div>
        </div>

    )
}