import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export function ProductCard({ product }) {
  const { addItem } = useCart()

  const handleAddToCart = (event) => {
    event.preventDefault()
    event.stopPropagation()
    addItem(product, 1)
  }

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`}>
        <div className="product-image-wrapper">
          <img src={product.image} alt={product.name} className="product-image" />
          {product.isOnSale && <span className="badge sale-badge">Promo</span>}
          {product.isFeatured && (
            <span className="badge featured-badge">Populaire</span>
          )}
        </div>
        <div className="product-content">
          <h3 className="product-title">{product.name}</h3>
          <p className="product-description">{product.shortDescription}</p>
          <div className="product-meta">
            <div className="product-price-block">
              <span className="product-price">
                {product.price.toFixed(2)}&nbsp;€
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="product-original-price">
                  {product.originalPrice.toFixed(2)}&nbsp;€
                </span>
              )}
            </div>
            <div className="product-rating">
              <span>★ {product.rating.toFixed(1)}</span>
              <span className="product-reviews">
                ({product.reviewsCount} avis)
              </span>
            </div>
          </div>
          <button
            type="button"
            className="secondary-button product-add-button"
            onClick={handleAddToCart}
          >
            Ajouter au panier
          </button>
        </div>
      </Link>
    </article>
  )
}

