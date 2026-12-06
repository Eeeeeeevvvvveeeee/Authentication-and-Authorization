import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom";
import './form.css'
import { AuthLayout } from "../components/Authlayout";
import { FormInput } from "../components/Forminputs";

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
        <AuthLayout eyebrow="Register" title="Create an account" subtitle="Enter your details!">
                {googleMessage && (
                    <p style={{ color: '#dc2626', fontSize: '0.85rem', marginBottom: '1rem' }}>
                        {googleMessage}
                    </p>
                )}
                <form className="auth-form" onSubmit={handleSubmit}>
                    <FormInput
                    label="Name: "
                    type="text"
                    value={name}
                    onChange={setName}
                    required
                    placeholder="Name"                    
                    />
                    <FormInput
                    label="Email: "
                    type="text"
                    value={email}
                    onChange={(e)=>{setEmail(e),setAttempt(0)}}
                    required
                    placeholder="Email"
                    />
                    <FormInput
                    label="Password: "
                    value={password}
                    onChange={setPassword}
                    required
                    placeholder="Password"
                    />
                    <FormInput
                    label="Role: "
                    value={role}
                    onChange={setRole}
                    required
                    placeholder="Role"
                    />
                    <button className="auth-button" type="submit" id="Register">Register</button>
                    <button className="auth-button" type="button" id="signin-btn" onClick={handleNavigate}>Login</button>
                </form>
        </AuthLayout>

    )
}