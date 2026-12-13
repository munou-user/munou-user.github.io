import { Section } from '../components/Section'
import { Tag } from '../components/Tag'
import { skillCategoryLabels, skills } from '../data/skills'
import type { SkillCategory } from '../types'
import styles from './Skills.module.css'

const categories = Object.keys(skillCategoryLabels) as SkillCategory[]

export function Skills() {
  return (
    <Section id="habilidades" title="Habilidades">
      <div className={styles.groups}>
        {categories.map((cat) => {
          const items = skills.filter((s) => s.category === cat)
          if (items.length === 0) return null
          return (
            <div key={cat}>
              <h3 className={styles.heading}>{skillCategoryLabels[cat]}</h3>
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
