import { combineReducers } from '@reduxjs/toolkit'
import cartReducer from './cartReducer'

const reducer = combineReducers({
  cartReducer,
})

export default reducer
