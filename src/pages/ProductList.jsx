import { useState } from 'react'
import useFetch from '../hooks/useFetch'
import useDebounce from '../hooks/useDebounce'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

const API = 'https://dummyjson.com/products'

export default function ProductList() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const debouncedSearch = useDebounce(search, 500)

  const { data, loading, error } = useFetch(
    `${API}/search?q=${encodeURIComponent(debouncedSearch)}&limit=0`
  )
  const { data: categories } = useFetch(`${API}/category-list`)

  const products = (data?.products ?? []).filter(
    (product) => category === '' || product.category === category
  )

  return (
    <>
      <div className="filters">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter
          categories={categories ?? []}
          value={category}
          onChange={setCategory}
        />
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && products.length === 0 && (
        <p className="status">No products found.</p>
      )}

      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  )
}