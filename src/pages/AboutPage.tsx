import { useTranslation } from 'src/translations'

export default function AboutPage() {
  const { t } = useTranslation()

  return (
    <div>
      <h1>{t('about')}</h1>
      <p>{t('aboutDescription')}</p>
    </div>
  )
}
