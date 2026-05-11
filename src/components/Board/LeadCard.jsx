import styles from './Board.module.css'

export default function LeadCard({ lead, onClick }) {
  const businessName = lead.businessName || lead.business_name || 'Unnamed'
  const contactName = lead.contactName || lead.contact_name || ''
  const score = lead.score ?? '—'
  const tier = lead.tier
  const topPainSignal = lead.topPainSignal
  const source = lead.source || lead.lead_source || ''
  const updatedAt = lead.updatedAt || lead.updated_at

  return (
    <div className={styles.card} onClick={() => onClick(lead)}>
      <div className={styles.cardHeader}>
        <span className={styles.businessName}>{businessName}</span>
        <span className={styles.score}>{score}</span>
      </div>
      <div className={styles.cardMeta}>
        <span className={styles.contact}>{contactName}</span>
        {tier && <span className={styles.tier} data-tier={tier}>{tier}</span>}
      </div>
      {topPainSignal && (
        <div className={styles.painSignal}>
          <span className={styles.painLabel}>Pain:</span> {topPainSignal}
        </div>
      )}
      <div className={styles.cardFooter}>
        <span className={styles.source}>{source}</span>
        <span className={styles.lastUpdate}>{formatRelative(updatedAt)}</span>
      </div>
    </div>
  )
}

function formatRelative(dateStr) {
  if (!dateStr) return ''
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}