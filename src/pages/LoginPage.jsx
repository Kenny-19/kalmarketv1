import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/'

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    const result = login(email, password)
    if (!result.ok) {
      setError(result.message)
      return
    }
    navigate(from, { replace: true })
  }

  return (
    <section className="page auth-page">
      <header className="page-header">
        <h1>Accès Client</h1>
        <p>Connectez-vous pour retrouver vos préférences et finaliser votre expérience shopping.</p>
      </header>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            placeholder="vous@exemple.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="login-password">Mot de passe</label>
          <input
            id="login-password"
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <p className="form-error">{error}</p>}
        <button type="submit" className="primary-button">
          Se connecter
        </button>
        <p className="auth-hint">
          Compte démo : <strong>demo@mymarket.test</strong> / <strong>demo1234</strong>
        </p>
      </form>
    </section>
  )
}


