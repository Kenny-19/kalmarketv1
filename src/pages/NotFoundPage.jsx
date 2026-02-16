import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="page not-found-page">
      <h1>Page introuvable</h1>
      <p>La page que vous recherchez n&apos;existe pas ou plus.</p>
      <Link to="/" className="primary-button">
        Retour à l&apos;accueil
      </Link>
    </section>
  )
}

