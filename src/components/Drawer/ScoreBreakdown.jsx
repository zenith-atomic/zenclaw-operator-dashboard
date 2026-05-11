import styles from './Drawer.module.css'
import Badge from '../common/Badge'

export default function ScoreBreakdown({ lead, onUpdate }) {
  const score = lead.score
  const breakdown = lead.scoreBreakdown || lead.score_breakdown || {}

  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>Score</div>
      <div className={styles.scoreDisplay}>
        <Badge score={score} />
        <span className={styles.scoreLabel}>Overall</span>
      </div>
      {Object.entries(breakdown).length > 0 ? (
        <div className={styles.breakdownList}>
          {Object.entries(breakdown).map(([key, val]) => (
            <div key={key} className={styles.breakdownItem}>
              <span className={styles.breakdownKey}>{key}</span>
              <span className={styles.breakdownVal}>{val}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>No breakdown available</div>
      )}
    </div>
  )
}