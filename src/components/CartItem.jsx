import useCart from '../hooks/useCart'

export default function CartItem({ item }) {
  const { dispatch } = useCart()

  const setQuantity = (quantity) =>
    dispatch({ type: 'UPDATE_QUANTITY', id: item.id, quantity })

  return (
    <li className="cart-item">
      <img src={item.thumbnail} alt={item.title} />
      <span className="title">{item.title}</span>
      <span>${(item.price * item.quantity).toFixed(2)}</span>
      <button onClick={() => setQuantity(item.quantity - 1)} aria-label="Decrease">-</button>
      <span>{item.quantity}</span>
      <button onClick={() => setQuantity(item.quantity + 1)} aria-label="Increase">+</button>
      <button onClick={() => dispatch({ type: 'REMOVE', id: item.id })}>Remove</button>
    </li>
  )
}