import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export function CartPage() {
  const { items, summary, updateQuantity, removeItem } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    navigate('/checkout')
  }

  return (
    <section className="page cart-page">
      <header className="page-header">
        <h1>Votre panier</h1>
        <p>Retrouvez ici les articles ajoutés avant de passer à la caisse.</p>
      </header>

      {items.length === 0 ? (
        <p>Votre panier est vide pour le moment.</p>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article
                key={item.product.id}
                className="cart-item"
              >
                <div className="cart-item-image">
                  <img src={item.product.image} alt={item.product.name} />
                </div>
                <div className="cart-item-info">
                  <h3>{item.product.name}</h3>
                  <p className="cart-item-price">
                    {item.product.price.toFixed(2)}&nbsp;€ / unité
                  </p>
                  <div className="cart-item-controls">
                    <label>
                      Qté
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(
                            item.product.id,
                            Number(e.target.value) || 1,
                          )
                        }
                      />
                    </label>
                    <button
                      type="button"
                      className="link-button"
                      onClick={() => removeItem(item.product.id)}
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside className="cart-summary">
            <h2>Récapitulatif</h2>
            <p>Articles : {summary.itemCount}</p>
            <p>Sous-total : {summary.subtotal.toFixed(2)}&nbsp;€</p>
            <p>Livraison : {summary.shipping.toFixed(2)}&nbsp;€</p>
            <p className="cart-total">
              Total : <strong>{summary.total.toFixed(2)}&nbsp;€</strong>
            </p>
            <button
              type="button"
              className="primary-button"
              onClick={handleCheckout}
            >
              Passer à la caisse
            </button>
          </aside>
        </div>
      )}
    </section>
  )
}

