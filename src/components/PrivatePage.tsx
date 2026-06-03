import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useTranslation } from 'src/translations'
import { useSelector } from 'react-redux'
import type { AppState } from '../redux/reduxStore'
import { isLoggedIn, logout } from '../auth'
import LanguageSwitcher from './LanguageSwitcher'

export default function PrivatePage({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const totalItems = useSelector((state: AppState) =>
    state.cartReducer.items.reduce((sum, item) => sum + item.quantity, 0),
  )

  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />
  }

  return (
    <>
      <nav style={{ display: 'flex', gap: 16, alignItems: 'center',backgroundColor:'rgb(99, 103, 104)',
        padding:12,
       }}>
        <Link style={{textDecoration:"none",color:"black"}} to="/home">{t('home')}</Link>
        <Link style={{textDecoration:"none",color:"black"}} to="/todos">{t('todos')}</Link>
        <Link style={{textDecoration:"none",color:"black"}} to="/products">{t('products')}</Link>
        <Link style={{textDecoration:"none",color:"black"}} to="/cart">{t('cartWithCount', { count: totalItems })}</Link>
        <Link style={{textDecoration:"none",color:"black"}} to="/about">{t('about')}</Link>
        <Link style={{textDecoration:"none",color:"black"}} to="/clone">{t('Clone')}</Link>
        <LanguageSwitcher />
        <button
          type="button"
          onClick={() => {
            logout()
            navigate('/login')
          }}
          style={{
            marginLeft: 'auto',
            backgroundColor: 'rgb(215, 225, 229)',
            borderRadius: 6,
            padding: '6px 12px',
            borderWidth: 0.2,
          }}
        >
          {t('logout')}
        </button>
      </nav>
      {children}
    </>
  )
}
