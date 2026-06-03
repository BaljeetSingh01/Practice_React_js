import { createSlice } from '@reduxjs/toolkit'
import type { CartState } from '../reduxInterfaces&Types'

const initialState: CartState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cartReducer',
  initialState,
  reducers: {
    addToCart: (state, { payload: product }) => {
    
      const item = state.items.find((i) => i.product.id === product.id)
      console.log(state.items,'addToCartqweeqwreqrwwer', product.id,item)
      if (item) item.quantity++
      else state.items.push({ product, quantity: 1 })
    },
    removeFromCart: (state, { payload: productId }) => {
      state.items = state.items
        .map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity - 1 } : i,
        )
        .filter((i) => i.quantity > 0)
    },
    clearCart: (state) => {
      state.items = []
    },
  },
})

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions
export default cartSlice.reducer
