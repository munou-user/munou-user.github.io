import { useState } from 'react'
import type { FormEvent } from 'react'
import { Icon } from '../components/Icon'
import { Section } from '../components/Section'
import { contactEndpoint } from '../data/site'
import { socialLinks } from '../data/social'
import { useLanguage } from '../i18n/languageState'
import styles from './Contact.module.css'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'invalid'

// GitHub Pages es estático: el formulario envía los datos a un servicio externo
// (ver data/site.ts) que los reenvía al correo del dueño sin publicarlo en la web.
export function Contact() {
  const { t } = useLanguage()
  const f = t.ui.form
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    // Campo trampa para bots: una persona real lo deja vacío
    if (data.get('website')) return
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    if (!name || !email || !message) {
      setStatus('invalid')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const available = contactEndpoint !== ''
  const feedback =
    status === 'sent'
      ? f.sent
      : status === 'error'
        ? f.error
        : status === 'invalid'
          ? f.required
          : !available
            ? f.unavailable
            : ''

  return (
    <Section id="contacto" title={t.ui.contactTitle}>
      <p className={styles.lead} data-reveal>{t.ui.contactLead}</p>

      <ul className={styles.social} data-reveal>
        {socialLinks.map((s) => (
          <li key={s.id}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              <Icon name={s.id} size={18} /> {s.label}
            </a>
          </li>
        ))}
      </ul>

      <form className={styles.form} onSubmit={onSubmit} noValidate data-reveal>
        <label>
          {f.name}
          <input name="name" type="text" autoComplete="name" required disabled={!available} />
        </label>
        <label>
          {f.email}
          <input name="email" type="email" autoComplete="email" required disabled={!available} />
        </label>
        <label>
          {f.message}
          <textarea name="message" rows={5} required disabled={!available} />
        </label>
        {/* Campo trampa anti-spam, oculto para personas */}
        <input
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className={styles.trap}
        />
        <button type="submit" disabled={!available || status === 'sending'}>
          {status === 'sending' ? f.sending : f.send}
        </button>
        <p className={styles.feedback} role="status" aria-live="polite">
          {feedback}
        </p>
      </form>
    </Section>
  )
}
