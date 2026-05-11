import styles from './Drawer.module.css'

export default function PainSignals({ lead, onUpdate }) {
  const signals = lead.painSignals || lead.pain_signals || []

  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>Pain Signals</div>
      {signals.length > 0 ? (
        <div className={styles.signalsList}>
          {signals.map((s, i) => (
            <div key={i} className={styles.signalItem}>
              <span className={styles.signalBullet}>•</span>
              <span>{s}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>No pain signals detected</div>
      )}
    </div>
  )
}