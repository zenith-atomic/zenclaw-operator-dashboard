import styles from './Drawer.module.css'

export default function EnrichmentSnapshot({ lead }) {
  const enrichment = lead.enrichment || lead.enrichmentData || {}
  const sources = enrichment.sources || []
  const confidence = enrichment.confidence || enrichment.score || null

  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>Enrichment</div>
      {confidence !== null && (
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Confidence</span>
          <span className={styles.fieldValue}>{confidence}</span>
        </div>
      )}
      {sources.length > 0 ? (
        <div className={styles.sourcesList}>
          {sources.map((s, i) => (
            <span key={i} className={styles.sourceTag}>{s}</span>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>No enrichment data yet</div>
      )}
    </div>
  )
}