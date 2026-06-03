import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next, useTranslation } from 'react-i18next'

import enTranslation from './en'
import hiTranslation from './hi'

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'hi'],
    resources: {
      en: { translation: enTranslation },
      hi: { translation: hiTranslation },
    },
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'app-lang',
    },
  })

/** League-style helper for React.js: strings('logIn') */
function strings(key: string, options?: Record<string, unknown>) {
  return i18n.t(key, options)
}

export default strings
export { i18n, useTranslation }
