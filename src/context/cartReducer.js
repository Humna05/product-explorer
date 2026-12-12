export function cartReducer(cart, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = cart.some((item) => item.id === action.product.id)
      if (exists) {
        return cart.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      const { id, title, price, thumbnail } = action.product
      return [...cart, { id, title, price, thumbnail, quantity: 1 }]
    }
    case 'REMOVE':
      return cart.filter((item) => item.id !== action.id)
    case 'UPDATE_QUANTITY':
      if (action.quantity < 1) {
        return cart.filter((item) => item.id !== action.id)
      }
      return cart.map((item) =>
        item.id === action.id ? { ...item, quantity: action.quantity } : item
      )
    default:
      return cart
  }
}