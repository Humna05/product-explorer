import { Link } from 'react-router'
import useCart from '../hooks/useCart'
import CartItem from '../components/CartItem'

export default function Cart() {
  const { cart, totalPrice } = useCart()

  if (cart.length === 0) {
    return (
      <p className="status">
        Your cart is empty. <Link to="/">Browse products</Link>
      </p>
    )
  }

  return (
    <>
      <h1>Your cart</h1>
      <ul className="cart-list">
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </ul>
      <h2>Total: ${totalPrice.toFixed(2)}</h2>
    </>
  )
}