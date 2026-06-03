import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'src/translations'

type ChatRole = 'user' | 'bot'

type ChatMessage = {
  id: string
  role: ChatRole
  text: string
}

function nowId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function normalize(s: string) {
  return s.trim().toLowerCase()
}

function makeReply(input: string, t: (key: string, options?: any) => string) {
  const text = normalize(input)
  if (!text) return t('chatbotEmpty')

  if (text.includes('language') || text.includes('hindi') || text.includes('english')) {
    return t('chatbotLanguageHelp')
  }
  if (text.includes('email') || text.includes('password') || text.includes('login') || text.includes('sign')) {
    return t('chatbotLoginHelp')
  }
  if (text.includes('products') || text.includes('cart')) {
    return t('chatbotCartHelp')
  }
  if (text.includes('todo') || text.includes('task')) {
    return t('chatbotTodoHelp')
  }

  return t('chatbotFallback')
}

export default function ChatbotWidget() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')

  const initialMessages = useMemo<ChatMessage[]>(
    () => [
      {
        id: nowId(),
        role: 'bot',
        text: t('chatbotWelcome'),
      },
    ],
    // re-create when language changes so welcome matches UI language
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t],
  )

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)

  const bottomRef = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [messages, open])

  function send() {
    const text = draft
    setDraft('')
    if (!text.trim()) return

    const userMsg: ChatMessage = { id: nowId(), role: 'user', text }
    const botMsg: ChatMessage = { id: nowId(), role: 'bot', text: makeReply(text, t) }
    setMessages((prev) => [...prev, userMsg, botMsg])
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        style={{
         position:"fixed",
         right:18,
         bottom:150,
         borderRadius:46,
         borderStyle:"solid",
         borderColor:"rgba(0,0,0,0.15)",
         backgroundColor:"rgb(184, 205, 212)",
         fontWeight:700,
         height:42,
         width:42,
         alignItems:"center",
         justifyContent:"center",
         
        }}
        aria-label={open ? t('chatbotClose') : t('chatbotOpen')}
        title={open ? t('chatbotClose') : t('chatbotOpen')}
      >
        {open ? '×' : '?'}
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label={t('chatbotTitle')}
          style={{
            position: 'fixed',
            right: 18,
            bottom: 84,
            width: 320,
            maxWidth: 'calc(100vw - 36px)',
            height: 420,
            maxHeight: 'calc(100vh - 140px)',
            backgroundColor: 'white',
            borderRadius: 12,
            borderWidth: 1,
            borderStyle: 'solid',
            borderColor: 'rgba(0,0,0,0.12)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 18px 60px rgba(0,0,0,0.22)',
          }}
        >
          <div
            style={{
              padding: '10px 12px',
              backgroundColor: 'rgb(220, 234, 212)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div style={{ fontWeight: 800 }}>{t('chatbotTitle')}</div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              style={{
                border: 0,
                background: 'transparent',
                cursor: 'pointer',
                fontSize: 18,
                lineHeight: 1,
              }}
              aria-label={t('chatbotClose')}
              title={t('chatbotClose')}
            >
              ×
            </button>
          </div>

          <div
            style={{
              padding: 12,
              overflowY: 'auto',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              backgroundColor: 'rgb(248, 248, 248)',
            }}
          >
            {messages.map((m) => (
              <div
                key={m.id}
                style={{
                  alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '88%',
                  padding: '10px 12px',
                  borderRadius: 12,
                  backgroundColor: m.role === 'user' ? 'rgb(159, 193, 205)' : 'white',
                  border: m.role === 'user' ? '1px solid rgba(0,0,0,0.08)' : '1px solid rgba(0,0,0,0.10)',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {m.text}
              </div>
            ))}
            {/* <div ref={bottomRef} /> */}
          </div>

          <div
            style={{
              padding: 10,
              display: 'flex',
              gap: 8,
              borderTop: '1px solid rgba(0,0,0,0.08)',
              backgroundColor: 'white',
            }}
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') send()
              }}
              placeholder={t('chatbotPlaceholder')}
              style={{
                flex: 1,
                borderRadius: 10,
                border: '1px solid rgba(0,0,0,0.18)',
                padding: '10px 12px',
              }}
            />
            <button
              type="button"
              onClick={send}
              style={{
                borderRadius: 10,
                border: '1px solid rgba(0,0,0,0.15)',
                padding: '10px 12px',
                backgroundColor: 'rgb(159, 193, 205)',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {t('chatbotSend')}
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}

