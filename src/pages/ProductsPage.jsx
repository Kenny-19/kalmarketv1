import { useMemo, useState } from 'react'
import { ProductCard } from '../components/ProductCard.jsx'
import { getAllProducts, getCategories } from '../utils/products.js'

export function ProductsPage() {
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('relevance')

  const categories = useMemo(() => getCategories(), [])
  const allProducts = useMemo(() => getAllProducts(), [])

  const filtered = useMemo(() => {
    let list = [...allProducts]

    if (category !== 'all') {
      list = list.filter((p) => p.category === category)
    }

    if (sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price)
    } else if (sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price)
    } else if (sort === 'rating') {
      list.sort((a, b) => b.rating - a.rating)
    }

    return list
  }, [allProducts, category, sort])

  return (
    <section className="page products-page">
      <header className="page-header">
        <h1>Le Catalogue</h1>
        <p>Une sélection rigoureuse de produits d'exception, alliant design et performance.</p>
      </header>

      <div className="products-toolbar">
        <div className="toolbar-group">
          <label htmlFor="category-select">Catégorie</label>
          <select
            id="category-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">Toutes</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="toolbar-group">
          <label htmlFor="sort-select">Tri</label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="relevance">Pertinence</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="rating">Mieux notés</option>
          </select>
        </div>
      </div>

      <div className="products-grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}


