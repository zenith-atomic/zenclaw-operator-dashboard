import styles from './Drawer.module.css'
import InlineEdit from '../common/InlineEdit'

export default function Notes({ lead, onUpdate }) {
  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>Notes</div>
      <InlineEdit
        value={lead.notes || ''}
        onSave={(val) => onUpdate({ notes: val })}
        placeholder="Add a note…"
        multiline
      />
    </div>
  )
}