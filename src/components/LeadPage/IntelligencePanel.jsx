import styles from './LeadPage.module.css'

export default function IntelligencePanel({ lead }) {
  const enrichment = lead.enrichment || lead.enrichmentData || {}
  const score = lead.score ?? '—'
  const breakdown = lead.scoreBreakdown || lead.score_breakdown || {}
  const signals = lead.painSignals || lead.pain_signals || []
  const sources = enrichment.sources || []

  return (
    <div className={styles.panel}>
      <h2 className={styles.panelTitle}>Intelligence</h2>

      <div className={styles.scoreSection}>
        <span className={styles.bigScore}>{score}</span>
        <span className={styles.scoreLabel}>score</span>
        {lead.tier && <span className={styles.tierBadge} data-tier={lead.tier}>{lead.tier} tier</span>}
      </div>

      {Object.keys(breakdown).length > 0 && (
        <div className={styles.breakdown}>
          <h3 className={styles.subTitle}>Score Breakdown</h3>
          {Object.entries(breakdown).map(([k, v]) => (
            <div key={k} className={styles.breakdownRow}>
              <span>{k}</span>
              <span>{v}</span>
            </div>
          ))}
        </div>
      )}

      {signals.length > 0 && (
        <div className={styles.signals}>
          <h3 className={styles.subTitle}>Pain Signals</h3>
          {signals.map((s, i) => (
            <div key={i} className={styles.signal}>{s}</div>
          ))}
        </div>
      )}

      {sources.length > 0 && (
        <div className={styles.sources}>
          <h3 className={styles.subTitle}>Sources</h3>
          <div className={styles.sourceList}>
            {sources.map((s, i) => (
              <span key={i} className={styles.sourceTag}>{s}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}