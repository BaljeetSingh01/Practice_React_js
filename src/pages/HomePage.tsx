import { useTranslation } from 'src/translations'
import { Link } from 'react-router-dom'

export default function HomePage() {
  const { t } = useTranslation()

  return (
    <div>
      <h1>{t('home')}</h1>
      <p>{t('welcome')}</p>
      <Link to="/products" style={{ marginTop: 12, display: 'inline-block' }}>
        {t('shopProducts')}
      </Link>
    </div>
  )
}
