import { Link } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard.jsx'
import { getFeaturedProducts, getAllProducts } from '../utils/products.js'

export function HomePage() {
  const featured = getFeaturedProducts(8)

  return (
    <div className="home-page">
      <section className="hero">
        <h1>L'Expérience Shopping<br />De Demain.</h1>
        <p>
          Découvrez une marketplace nouvelle génération. Fluide, sécurisée et pensée
          pour l'excellence visuelle. Plongez dans un univers où chaque pixel compte.
        </p>
        <div className="hero-cta">
          <Link to="/products" className="primary-button">
            Explorer le Catalogue
          </Link>
          <button className="secondary-button" onClick={() => document.getElementById('populaires').scrollIntoView({ behavior: 'smooth' })}>
            Voir les Tendances
          </button>
        </div>
      </section>

      <div className="home-sections">
        <section id="populaires" className="home-section reveal">
          <h2>Collection Exclusive</h2>
          <div className="products-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="home-section reveal" style={{ padding: '8rem 2rem', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
          <h2 className="reveal-delayed-1" style={{ marginBottom: '5rem', textAlign: 'left', fontSize: '2.5rem', letterSpacing: '-0.03em' }}>Notre Vision</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem' }}>
            <div className="reveal-delayed-1">
              <h3 style={{ fontWeight: '600', marginBottom: '1.5rem', fontSize: '1.25rem', letterSpacing: '-0.02em' }}>Performance</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.05rem' }}>Une infrastructure pensée pour la fluidité, garantissant une navigation sans friction et une réactivité instantanée.</p>
            </div>
            <div className="reveal-delayed-2">
              <h3 style={{ fontWeight: '600', marginBottom: '1.5rem', fontSize: '1.25rem', letterSpacing: '-0.02em' }}>Esthétique Minimaliste</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.05rem' }}>Une interface épurée qui met en valeur l'essentiel : l'excellence de vos produits et la clarté de votre expérience.</p>
            </div>
            <div className="reveal-delayed-3">
              <h3 style={{ fontWeight: '600', marginBottom: '1.5rem', fontSize: '1.25rem', letterSpacing: '-0.02em' }}>Sûreté</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.05rem' }}>Chaque transaction est protégée par les plus hauts standards de sécurité, vous offrant une tranquillité d'esprit totale.</p>
            </div>
          </div>
        </section>

        <section className="home-section reveal">
          <h2>Offres Spéciales</h2>
          <div className="products-grid">
            {getAllProducts()
              .filter((p) => p.isOnSale)
              .slice(0, 4)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </section>
      </div>
    </div>
  )
}

