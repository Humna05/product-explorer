import { useParams, Link } from 'react-router'
import useFetch from '../hooks/useFetch'
import useCart from '../hooks/useCart'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

export default function ProductDetail() {
  const { id } = useParams()
  const { dispatch } = useCart()
  const { data: product, loading, error } = useFetch(
    `https://dummyjson.com/products/${id}`
  )

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />

  return (
    <>
      <Link to="/">&larr; Back to products</Link>
      <div className="detail">
        <img src={product.thumbnail} alt={product.title} />
        <div>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <p>Category: {product.category}</p>
          <p>Rating: {product.rating} / 5</p>
          <h2>${product.price}</h2>
          <button onClick={() => dispatch({ type: 'ADD', product })}>Add to cart</button>
        </div>
      </div>
    </>
  )
}