import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export function CheckoutPage() {
  const { summary, clearCart, items } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    address: '',
    city: '',
    postalCode: '',
    delivery: 'standard',
    cardNumber: '',
    expiry: '',
    cvc: '',
  })
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')

    if (items.length === 0) {
      setError('Votre panier est vide.')
      return
    }

    const orderId = `CMD-${Math.floor(100000 + Math.random() * 900000).toString()}`
    clearCart()
    navigate('/order-confirmation', { state: { orderId } })
  }

  return (
    <section className="page checkout-page">
      <header className="page-header">
        <h1>Paiement</h1>
        <p>Complétez vos informations pour finaliser la commande.</p>
      </header>
      <form className="checkout-grid" onSubmit={handleSubmit}>
        <section className="checkout-section">
          <h2>Adresse de livraison</h2>
          <div className="form-field">
            <label htmlFor="name">Nom complet</label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="address">Adresse</label>
            <input
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="city">Ville</label>
            <input
              id="city"
              name="city"
              value={form.city}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="postalCode">Code postal</label>
            <input
              id="postalCode"
              name="postalCode"
              value={form.postalCode}
              onChange={handleChange}
              required
            />
          </div>
        </section>
        <section className="checkout-section">
          <h2>Livraison</h2>
          <div className="form-field">
            <label>
              <input
                type="radio"
                name="delivery"
                value="standard"
                checked={form.delivery === 'standard'}
                onChange={handleChange}
              />
              Standard (2–3 jours)
            </label>
          </div>
          <div className="form-field">
            <label>
              <input
                type="radio"
                name="delivery"
                value="express"
                checked={form.delivery === 'express'}
                onChange={handleChange}
              />
              Express (24h)
            </label>
          </div>
        </section>
        <section className="checkout-section">
          <h2>Paiement</h2>
          <div className="form-field">
            <label htmlFor="cardNumber">Numéro de carte (mock)</label>
            <input
              id="cardNumber"
              name="cardNumber"
              value={form.cardNumber}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="expiry">Expiration</label>
            <input
              id="expiry"
              name="expiry"
              placeholder="MM/AA"
              value={form.expiry}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="cvc">CVC</label>
            <input
              id="cvc"
              name="cvc"
              value={form.cvc}
              onChange={handleChange}
              required
            />
          </div>
          {error && <p className="form-error">{error}</p>}
          <p className="checkout-total">
            Total à payer : <strong>{summary.total.toFixed(2)}&nbsp;€</strong>
          </p>
          <button type="submit" className="primary-button">
            Payer maintenant (simulation)
          </button>
        </section>
      </form>
    </section>
  )
}


