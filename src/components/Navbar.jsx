import { Link } from 'react-router'
import useCart from '../hooks/useCart'

export default function Navbar() {
  const { totalItems } = useCart()

  return (
    <nav className="navbar">
      <Link to="/">Product Explorer</Link>
      <Link to="/cart">Cart ({totalItems})</Link>
    </nav>
  )
}