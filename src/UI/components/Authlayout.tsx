import '../auth/form.css'
interface AuthLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}
export function AuthLayout ({eyebrow, title, subtitle, children}: AuthLayoutProps){
    return(
        <div className="auth-container">
      <div className="auth-card">
        <p className="auth-eyebrow">{eyebrow}</p>
        <h1 className="auth-title">{title}</h1>
        <p className="auth-subtitle">{subtitle}</p>
        {children}
      </div>
    </div>
    )
}