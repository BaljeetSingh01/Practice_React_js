import { configureStore } from '@reduxjs/toolkit'
import reducer from './reduxReducers'

const store = configureStore({
  reducer,
})

export type AppDispatch = typeof store.dispatch
export type AppState = ReturnType<typeof store.getState>

export default store
