import { useParams } from 'react-router-dom'
import { getProductById } from '../utils/products.js'
import { useCart } from '../context/CartContext.jsx'

export function ProductDetailPage() {
  const { productId } = useParams()
  const product = getProductById(productId)
  const { addItem } = useCart()

  const handleAddToCart = () => {
    if (product) {
      addItem(product, 1)
    }
  }

  if (!product) {
    return (
      <section className="page product-detail-page">
        <header className="page-header">
          <h1>Produit introuvable</h1>
          <p>Ce produit n&apos;existe pas dans le catalogue statique.</p>
        </header>
      </section>
    )
  }

  return (
    <section className="page product-detail-page">
      <header className="page-header">
        <h1>{product.name}</h1>
        <p>{product.shortDescription}</p>
      </header>

      <div className="product-detail-layout">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-detail-info">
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
          <p className="product-full-description">{product.description}</p>
          <button type="button" className="primary-button" onClick={handleAddToCart}>
            Ajouter au panier
          </button>
        </div>
      </div>
    </section>
  )
}

