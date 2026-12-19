import { Section } from '../components/Section'
import { Tag } from '../components/Tag'
import { useLanguage } from '../i18n/languageState'
import type { SkillCategory } from '../types'
import styles from './Skills.module.css'

export function Skills() {
  const { t } = useLanguage()
  const categories = Object.keys(t.skillCategoryLabels) as SkillCategory[]
  return (
    <Section id="habilidades" title={t.ui.skillsTitle}>
      <div className={styles.groups}>
        {categories.map((cat) => {
          const items = t.skills.filter((s) => s.category === cat)
          if (items.length === 0) return null
          return (
            <div key={cat} data-reveal="group">
              <h3 className={styles.heading}>{t.skillCategoryLabels[cat]}</h3>
              <ul className={styles.list}>
                {items.map((s) => (
                  <Tag key={s.name} label={s.name} />
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
