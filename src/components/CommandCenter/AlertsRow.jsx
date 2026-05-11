import { Link } from 'react-router-dom'
import styles from './CommandCenter.module.css'

export default function AlertsRow({ data }) {
  const { warnings = [], recentActivity = [], failedJobs = 0 } = data || {}

  return (
    <div className={styles.row}>
      <div className={styles.rowLabel}>Operator</div>
      <div className={styles.rowItems}>
        {warnings.map((w, i) => (
          <div key={i} className={styles.alert}>
            <span className={styles.alertIcon}>⚠</span>
            <span>{w}</span>
          </div>
        ))}
        {recentActivity.slice(0, 3).map((a, i) => (
          <div key={i} className={styles.activityItem}>
            <span className={styles.activityTime}>{formatTime(a.timestamp)}</span>
            <span>{a.message}</span>
          </div>
        ))}
        {failedJobs > 0 && (
          <Link to="/ops" className={styles.opsLink}>
            {failedJobs} failed job{failedJobs > 1 ? 's' : ''} — view in Ops Console →
          </Link>
        )}
      </div>
    </div>
  )
}

function formatTime(ts) {
  if (!ts) return ''
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}