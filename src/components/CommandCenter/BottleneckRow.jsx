import styles from './CommandCenter.module.css'

export default function BottleneckRow({ data }) {
  const {
    queueHealth = 'unknown',
    stuckCounts = {},
    failureCount = 0,
    retryCount = 0,
    lastRunSummary = '',
  } = data || {}

  return (
    <div className={styles.row}>
      <div className={styles.rowLabel}>Machine Health</div>
      <div className={styles.rowItems}>
        <div className={styles.metric} data-health={queueHealth}>
          <span className={styles.metricLabel}>Queue</span>
          <span className={styles.metricValue}>{queueHealth}</span>
        </div>
        {Object.entries(stuckCounts).map(([stage, count]) => (
          <div key={stage} className={styles.metric}>
            <span className={styles.metricLabel}>Stuck: {stage}</span>
            <span className={styles.metricValue}>{count}</span>
          </div>
        ))}
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Failures</span>
          <span className={styles.metricValue} data-danger={failureCount > 0}>{failureCount}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Retries</span>
          <span className={styles.metricValue}>{retryCount}</span>
        </div>
        {lastRunSummary && (
          <div className={styles.runSummary}>{lastRunSummary}</div>
        )}
      </div>
    </div>
  )
}