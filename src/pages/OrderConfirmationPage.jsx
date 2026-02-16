import { useLocation, Link } from 'react-router-dom'
import { useMemo } from 'react'

export function OrderConfirmationPage() {
  const location = useLocation()
  const orderIdFromState = location.state?.orderId
  const orderId = useMemo(() =>
    orderIdFromState || `CMD-${Math.floor(100000 + Math.random() * 900000).toString()}`,
    [orderIdFromState]
  )

  return (
    <section className="page order-confirmation-page">
      <header className="page-header">
        <h1>Commande confirmée</h1>
        <p>Merci pour votre achat !</p>
      </header>
      <p>
        Votre numéro de commande est{' '}
        <strong className="order-id">{orderId}</strong>.
      </p>
      <p>
        Un résumé de commande (mock) pourra être affiché ici avec plus de détails
        lorsque le backend sera connecté.
      </p>
      <div className="order-actions">
        <Link to="/products" className="primary-button">
          Continuer mes achats
        </Link>
        <Link to="/profile" className="secondary-button">
          Voir mon compte
        </Link>
      </div>
    </section>
  )
}

