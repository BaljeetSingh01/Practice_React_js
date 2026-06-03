import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import strings, { useTranslation } from 'src/translations'
import { addProductToCart, removeProductFromCart } from '../redux/reduxActions/cartActions'
import { getProductsApi } from '../redux/reduxActions/productActions'
import type { Product } from '../types/product'

export default function ProductsPage() {
  const { t } = useTranslation()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const items = useSelector((state: any) => state.cartReducer.items)

  useEffect(() => {
    getProductsApi()
      .then((data) => setProducts(data))
      .catch(() => setError(strings('productsLoadError')))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>{t('loadingProducts')}</p>
  if (error) return <p style={{ color: 'crimson' }}>{error}</p>

  return (
    <div>
      <h1>{t('products')}</h1>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: 16,
        }}
      >
        {products.map((product) => (
          <article
            key={product.id}
            style={{
              backgroundColor: 'rgb(238, 227, 227)',
              borderRadius: 8,
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{ height: 140, objectFit: 'contain', marginBottom: 8 }}
            />
            <h3 style={{ fontSize: 14, margin: '0 0 8px' }}>{product.title}</h3>
            <p style={{ margin: '0 0 8px', fontWeight: 'bold' }}>
              ${product.price.toFixed(2)}
            </p>
            {items.find(
              (item: any) => item.product.id === product.id && item.quantity > 0,
            ) ? (
              <div>
                <button onClick={() => addProductToCart(product)}>+</button>
                <button>
                  {items.find((item: any) => item.product.id === product.id)?.quantity || 0}
                </button>
                <button onClick={() => removeProductFromCart(product.id)}>-</button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => addProductToCart(product)}
                style={{
                  marginTop: 'auto',
                  backgroundColor: 'rgb(159, 193, 205)',
                  borderRadius: 6,
                  padding: 8,
                  borderWidth: 0.2,
                }}
              >
                {t('addToCart')}
              </button>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}
