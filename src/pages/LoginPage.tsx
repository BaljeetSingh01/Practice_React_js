import { Form, Formik } from 'formik'
import type { CSSProperties } from 'react'
import { useTranslation } from 'src/translations'
import { Navigate, useNavigate } from 'react-router-dom'
import ChatbotWidget from '../components/ChatbotWidget'
import LanguageSwitcher from '../components/LanguageSwitcher'
import { isLoggedIn, login } from '../auth'

type LoginFormValues = {
  email: string
  password: string
}

const inputStyle: CSSProperties = {
  backgroundColor: 'rgb(238, 227, 227)',
  borderRadius: 6,
  padding: 8,
  borderWidth: 0.2,
}

const submitStyle: CSSProperties = {
  backgroundColor: 'rgb(159, 193, 205)',
  borderRadius: 6,
  padding: 8,
  borderWidth: 0.2,
}

const loginTitleStyle: CSSProperties = {
  fontFamily: "'Gasoek One', sans-serif",
  fontWeight: 600,
  fontSize: '1.75rem',
  margin: '0 0 16px',
  letterSpacing: '0.02em',
}

export default function LoginPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  if (isLoggedIn()) {
    return <Navigate to="/home" replace />
  }

  return (
    <div style={{ maxWidth: 360, margin: '48px auto' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <LanguageSwitcher />
      </div>
      <h1 style={loginTitleStyle}>{t('logIn')}</h1>

      <Formik<LoginFormValues>
        initialValues={{ email: '', password: '' }}
        validate={(values) => {
          const errors: Partial<Record<keyof LoginFormValues, string>> = {}
          if (!values.email.trim() || !values.password.trim()) {
            errors.email = t('emailPasswordRequired')
          }
          return errors
        }}
        onSubmit={() => {
          login()
          navigate('/home')
        }}
      >
        {({ values, errors, touched, handleChange, handleBlur, setFieldValue }) => (
          <Form style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <input
              type="email"
              name="email"
              placeholder={t('emailAddress')}
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              style={inputStyle}
            />
            <input
              type="password"
              inputMode="numeric"
              name="password"
              placeholder={t('password')}
              value={values.password}
              onChange={(e) => setFieldValue('password', e.target.value.replace(/\D/g, ''))}
              onBlur={handleBlur}
              style={inputStyle}
            />
            {touched.email && errors.email && (
              <p style={{ color: 'crimson', margin: 0 }}>{errors.email}</p>
            )}
            <button type="submit" style={submitStyle}>
              {t('signIn')}
            </button>
          </Form>
        )}
      </Formik>
      <ChatbotWidget />
    </div>
  )
}

/* ----- Previous manual form (useState) -----

import { useState, type FormEvent } from 'react'
import { useTranslation } from 'src/translations'
import { Navigate, useNavigate } from 'react-router-dom'
import LanguageSwitcher from '../components/LanguageSwitcher'
import { isLoggedIn, login } from '../auth'

export default function LoginPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isLoggedIn()) {
    return <Navigate to="/home" replace />
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      setError(t('emailPasswordRequired'))
      return
    }
    login()
    navigate('/home')
  }

  return (
    <div style={{ maxWidth: 360, margin: '48px auto' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <LanguageSwitcher />
      </div>
      <h1>{t('logIn')}</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <input
          type="email"
          placeholder={t('emailAddress')}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            backgroundColor: 'rgb(238, 227, 227)',
            borderRadius: 6,
            padding: 8,
            borderWidth: 0.2,
          }}
        />
        <input
          type="password"
          inputMode="numeric"
          placeholder={t('password')}
          value={password}
          onChange={(e) => setPassword(e.target.value.replace(/\D/g, ''))}
          style={{
            backgroundColor: 'rgb(238, 227, 227)',
            borderRadius: 6,
            padding: 8,
            borderWidth: 0.2,
          }}
        />
        {error && <p style={{ color: 'crimson', margin: 0 }}>{error}</p>}
        <button
          type="submit"
          style={{
            backgroundColor: 'rgb(159, 193, 205)',
            borderRadius: 6,
            padding: 8,
            borderWidth: 0.2,
          }}
        >
          {t('signIn')}
        </button>
      </form>
    </div>
  )
}

----- End previous manual form ----- */
