import { useTranslation } from 'src/translations'

const languages = [
  { code: 'en', labelKey: 'englishText' },
  { code: 'hi', labelKey: 'hindiText' },
] as const

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation()

  return (
    <select
      value={i18n.language.startsWith('hi') ? 'hi' : 'en'}
      onChange={(e) => void i18n.changeLanguage(e.target.value)}
      aria-label={t('selectlanguagefortheapplication')}
      style={{
        backgroundColor: 'rgb(238, 227, 227)',
        borderRadius: 6,
        padding: '6px 10px',
        borderWidth: 0.2,
      }}
    >
      {languages.map(({ code, labelKey }) => (
        <option key={code} value={code}>
          {t(labelKey)}
        </option>
      ))}
    </select>
  )
}
