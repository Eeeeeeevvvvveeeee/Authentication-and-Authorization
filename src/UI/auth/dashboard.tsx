import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import './form.css'
export default function Dashboard() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [role, setRole] = useState('')
    const [userList, setUserlist] = useState<{ name: string, email: string, role: string }[]>([])
    const navigate = useNavigate()

    useEffect(() => {
        async function uid() {
            const result = await window.pageAPI.getUser()
            if (result) {
                setName(result.name)
                setEmail(result.email)
                setRole(result.role)

                if (result.role === 'admin') {
                    const allUser = await window.pageAPI.getAll()
                    setUserlist(allUser)
                }
            }
        }
        uid()
    }, [])
    async function changeRole(targetEmail: string, currentRole: string) {
        const newRole = currentRole === 'admin' ? 'user' : 'admin';

        // Call backend to update
        const success = await window.pageAPI.updateRole({ email: targetEmail, newRole });

        if (success) {
            // Re-fetch the list to show the updated role
            const updatedUsers = await window.pageAPI.getAll();
            setUserlist([...updatedUsers])
        }
    }

    async function handleLogout() {
        await window.pageAPI.logout()
        navigate('/');
    }
    async function handleDelete(targetEmail: string) {
        const confirm = window.confirm('Are you sure about it?')
        if (!confirm)
            return
        const delid = await window.pageAPI.deleteUser(targetEmail)
        if (delid) {
            if (targetEmail === email) {
                navigate('/')
            } else {
                setUserlist((x) => x.filter((y) => y.email !== targetEmail))
            }
        }
    }

    return (
        <div className="auth-container">
            <div className="dash-card">
                <div className="dash-header">
                    <div>
                        <p className="auth-eyebrow">DASHBOARD</p>
                        <h1 className="auth-title">Welcome {name}</h1>
                        <p className="auth-subtitle" style={{ marginBottom: 0 }}>
                            Your Email: {email} and Role: <span className={`role-badge ${role}`}>{role}</span>
                        </p>
                    </div>
                    <div className="dash-actions">
                        <button className="dash-btn-secondary" onClick={handleLogout}>
                            Log out
                        </button>
                        <button className="dash-btn-danger" onClick={() => handleDelete(email)}>
                            Delete Account
                        </button>
                    </div>
                </div>

                {role === 'admin' && (
                    <div>
                        <h2 className="auth-eyebrow">Admin Panel - {userList.length} Users</h2>
                        <table className="dash-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {userList.map((user) => (
                                    <tr key={user.email}>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            <span className={`role-badge ${user.role}`}>{user.role}</span>
                                        </td>
                                        <td className="table-actions">
                                            {user.email !== email && (
                                                <>
                                                    <button onClick={() => changeRole(user.email, user.role)}>
                                                        {user.role === 'admin' ? 'Demote to User' : 'Make Admin'}
                                                    </button>
                                                    <button className="dash-btn-danger" onClick={() => handleDelete(user.email)}
                                                        style={{ marginLeft: '0.5rem', color: '#dc2626' }}>
                                                        Delete
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                    </div>

                )}
            </div>
        </div >
    )
}
