import { products } from '../data/products.js'

export function getAllProducts() {
  return products
}

export function getProductById(id) {
  return products.find((p) => p.id === id)
}

export function getFeaturedProducts(limit = 4) {
  return products.filter((p) => p.isFeatured).slice(0, limit)
}

export function getCategories() {
  const set = new Set(products.map((p) => p.category))
  return Array.from(set)
}

