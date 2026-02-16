import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'

export function Header() {
  const { summary } = useCart()
  const { user, isAuthenticated, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="header">
      <div className="header-left">
        <Link to="/" className="logo-text">
          MyMarket
        </Link>
        <div className="header-search">
          <input
            type="search"
            placeholder="Rechercher un produit..."
            aria-label="Rechercher un produit"
          />
        </div>
      </div>
      <nav className="header-nav">
        <NavLink to="/products">Catalogue</NavLink>
        {isAuthenticated ? (
          <>
            <NavLink to="/profile">
              {user?.name ? `Bonjour, ${user.name.split(' ')[0]}` : 'Mon compte'}
            </NavLink>
            <button type="button" className="link-button" onClick={logout}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Connexion</NavLink>
            <NavLink to="/register">Inscription</NavLink>
          </>
        )}
        <button
          type="button"
          className="link-button theme-toggle"
          onClick={toggleTheme}
          style={{ fontSize: '1.2rem', padding: '0 0.5rem' }}
          aria-label="Changer le thème"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <NavLink to="/cart" className="cart-link">
          Panier {summary.itemCount > 0 ? `(${summary.itemCount})` : ''}
        </NavLink>
      </nav>
    </header>
  )
}

