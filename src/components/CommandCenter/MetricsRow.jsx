import styles from './CommandCenter.module.css'

export default function MetricsRow({ data }) {
  const {
    qualifiedToday = 0,
    draftedToday = 0,
    pendingApprovalCount = 0,
    bookedValue = 0,
    projectedValue = 0,
  } = data || {}

  return (
    <div className={styles.row}>
      <div className={styles.rowLabel}>Output</div>
      <div className={styles.rowItems}>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Qualified today</span>
          <span className={styles.metricValue}>{qualifiedToday}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Drafted today</span>
          <span className={styles.metricValue}>{draftedToday}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Pending approval</span>
          <span className={styles.metricValue}>{pendingApprovalCount}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Booked</span>
          <span className={styles.metricValue}>${bookedValue?.toLocaleString() ?? 0}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Projected</span>
          <span className={styles.metricValue}>${projectedValue?.toLocaleString() ?? 0}</span>
        </div>
      </div>
    </div>
  )
}