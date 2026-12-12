import { Link } from 'react-router'
import useCart from '../hooks/useCart'

export default function ProductCard({ product }) {
  const { dispatch } = useCart()

  return (
    <article className="card">
      <Link to={`/product/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} />
        <h3>{product.title}</h3>
      </Link>
      <p>${product.price}</p>
      <button onClick={() => dispatch({ type: 'ADD', product })}>Add to cart</button>
    </article>
  )
}