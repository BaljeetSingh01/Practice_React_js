import { useTranslation } from 'src/translations'
import { useSelector } from 'react-redux'
import {
  clearCartItems,
  removeProductFromCart,
} from '../redux/reduxActions/cartActions'
import type { AppState } from '../redux/reduxStore'

export default function CartPage() {
  const { t } = useTranslation()
  const items = useSelector((state: AppState) => state.cartReducer.items)
  const totalPrice = useSelector((state: AppState) =>
    state.cartReducer.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    ),
  )

  if (items.length === 0) {
    return (
      <div>
        <h1>{t('cart')}</h1>
        <p>{t('cartEmpty')}</p>
      </div>
    )
  }

  return (
    <div>
      <h1>{t('cart')}</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {items.map((item) => (
          <div
            key={item.product.id}
            style={{
              display: 'flex',
              gap: 12,
              alignItems: 'center',
              backgroundColor: 'rgb(220, 234, 212)',
              borderRadius: 8,
              padding: 12,
            }}
          >
            <img
              src={item.product.image}
              alt={item.product.title}
              style={{ width: 64, height: 64, objectFit: 'contain' }}
            />
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontWeight: 'bold' }}>{item.product.title}</p>
              <p style={{ margin: '4px 0 0' }}>
                {t('cartLinePrice', {
                  price: item.product.price.toFixed(2),
                  quantity: item.quantity,
                })}
              </p>
            </div>
            <button
              type="button"
              onClick={() => removeProductFromCart(item.product.id)}
              style={{
                backgroundColor: 'rgb(159, 193, 205)',
                borderRadius: 6,
                padding: '6px 12px',
                borderWidth: 0.2,
              }}
            >
              {t('remove')}
            </button>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 16, fontWeight: 'bold' }}>
        {t('cartTotal', { amount: totalPrice.toFixed(2) })}
      </p>
      <button
        type="button"
        onClick={clearCartItems}
        style={{
          marginTop: 8,
          backgroundColor: 'rgb(159, 193, 205)',
          borderRadius: 6,
          padding: '8px 16px',
          borderWidth: 0.2,
        }}
      >
        {t('clearCart')}
      </button>
    </div>
  )
}
