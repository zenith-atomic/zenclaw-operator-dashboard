import styles from './Drawer.module.css'

export default function ActivityTimeline({ lead }) {
  const events = lead.activityLog || lead.activity_log || lead.timeline || []

  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>Activity</div>
      {events.length > 0 ? (
        <div className={styles.timeline}>
          {events.map((e, i) => (
            <div key={i} className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div className={styles.timelineContent}>
                <span className={styles.timelineEvent}>{e.event || e.message || e}</span>
                {e.timestamp && (
                  <span className={styles.timelineTime}>
                    {new Date(e.timestamp).toLocaleString()}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>No activity recorded</div>
      )}
    </div>
  )
}