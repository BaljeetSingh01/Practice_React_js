import type { Product } from '../../types/product'
import { addToCart, clearCart, removeFromCart } from '../reduxReducers/cartReducer'
import store from '../reduxStore'

const { dispatch } = store

export const addProductToCart = (product: Product) => {
  dispatch(addToCart(product))
}

export const removeProductFromCart = (productId: number) => {
  dispatch(removeFromCart(productId))
}

export const clearCartItems = () => {
  dispatch(clearCart())
}
