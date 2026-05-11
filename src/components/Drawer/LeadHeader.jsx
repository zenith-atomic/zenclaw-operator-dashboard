import styles from './Drawer.module.css'

export default function LeadHeader({ lead, onUpdate }) {
  const score = lead.score ?? '—'
  const tier = lead.tier
  const stage = lead.stage || 'sourced'
  const source = lead.source || lead.lead_source || ''

  return (
    <div className={styles.section}>
      <div className={styles.leadName}>{lead.businessName || lead.business_name || 'Unnamed Lead'}</div>
      <div className={styles.headerMeta}>
        <span className={styles.score}>{score}</span>
        {tier && <span className={styles.tierBadge} data-tier={tier}>{tier}</span>}
        <span className={styles.stageBadge}>{stage}</span>
        {source && <span className={styles.source}>{source}</span>}
      </div>
    </div>
  )
}