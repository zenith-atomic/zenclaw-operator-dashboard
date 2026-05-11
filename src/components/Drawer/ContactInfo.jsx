import styles from './Drawer.module.css'

export default function ContactInfo({ lead, onUpdate }) {
  const fields = [
    { label: 'Name', key: 'contactName' },
    { label: 'Email', key: 'email' },
    { label: 'Phone', key: 'phone' },
    { label: 'Business', key: 'businessName' },
  ]

  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>Contact</div>
      {fields.map(({ label, key }) => (
        lead[key] ? (
          <div key={key} className={styles.field}>
            <span className={styles.fieldLabel}>{label}</span>
            <span className={styles.fieldValue}>{lead[key]}</span>
          </div>
        ) : null
      ))}
    </div>
  )
}