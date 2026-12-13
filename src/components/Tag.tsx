import styles from './Tag.module.css'

export function Tag({ label }: { label: string }) {
  return <li className={styles.tag}>{label}</li>
}
