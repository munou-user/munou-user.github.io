import { useState } from 'react'
import { Icon } from '../components/Icon'
import { Section } from '../components/Section'
import { profile } from '../data/profile'
import { socialLinks } from '../data/social'
import styles from './Contact.module.css'

// GitHub Pages es estático: no hay servidor que envíe correos.
// Versión inicial: mailto + botón de copiar. Más adelante se puede conectar
// un formulario a un servicio externo (Formspree, Web3Forms, EmailJS).
export function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* portapapeles no disponible */
    }
  }

  return (
    <Section id="contacto" title="Contacto">
      <p className={styles.lead}>¿Tienes una idea, una oferta o solo quieres saludar? Escríbeme.</p>
      <div className={styles.email}>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <button type="button" onClick={copyEmail}>
          {copied ? 'Copiado ✓' : 'Copiar'}
        </button>
      </div>
      <ul className={styles.social}>
        {socialLinks
          .filter((s) => s.id !== 'email')
          .map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                <Icon name={s.id} size={18} /> {s.label}
              </a>
            </li>
          ))}
      </ul>
      <span className="visually-hidden" role="status" aria-live="polite">
        {copied ? 'Correo copiado al portapapeles' : ''}
      </span>
    </Section>
  )
}
