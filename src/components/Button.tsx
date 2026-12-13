import type { ReactNode } from 'react'
import styles from './Button.module.css'

interface ButtonProps {
  href: string
  variant?: 'primary' | 'ghost'
  external?: boolean
  download?: boolean
  children: ReactNode
}

export function Button({ href, variant = 'primary', external = false, download, children }: ButtonProps) {
  return (
    <a
      className={`${styles.button} ${styles[variant]}`}
      href={href}
      download={download}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
