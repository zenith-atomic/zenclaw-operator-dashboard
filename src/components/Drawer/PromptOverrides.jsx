import styles from './Drawer.module.css'
import InlineEdit from '../common/InlineEdit'

export default function PromptOverrides({ lead, onUpdate }) {
  const overrides = lead.promptOverrides || lead.prompt_overrides || {}

  const handleSave = (field, val) => {
    onUpdate({ [field]: val })
  }

  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>Prompt Overrides</div>
      {Object.keys(overrides).length > 0 ? (
        <div className={styles.overridesList}>
          {Object.entries(overrides).map(([key, val]) => (
            <div key={key} className={styles.overrideItem}>
              <span className={styles.overrideKey}>{key}</span>
              <InlineEdit value={val} onSave={(v) => handleSave(`promptOverrides.${key}`, v)} />
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>No overrides set</div>
      )}
    </div>
  )
}