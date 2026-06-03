import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import PrivatePage from './components/PrivatePage'
import { isLoggedIn } from './auth'
import AboutPage from './pages/AboutPage'
import CartPage from './pages/CartPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import ProductsPage from './pages/ProductsPage'
import TodoPage from './pages/TodoPage'
import ClonePage from './pages/ClonePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Navigate to={isLoggedIn() ? '/home' : '/login'} replace />} />
        <Route path="/home" element={<PrivatePage><HomePage /></PrivatePage>} />
        <Route path="/todos" element={<PrivatePage><TodoPage /></PrivatePage>} />
        <Route path="/products" element={<PrivatePage><ProductsPage /></PrivatePage>} />
        <Route path="/cart" element={<PrivatePage><CartPage /></PrivatePage>} />
        <Route path="/about" element={<PrivatePage><AboutPage /></PrivatePage>} />
        <Route path="/clone" element={<PrivatePage><ClonePage /></PrivatePage>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
