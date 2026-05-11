import LeadCard from './LeadCard'
import styles from './Board.module.css'

const stageLabels = {
  sourced: 'Sourced',
  enriched: 'Enriched',
  qualified: 'Qualified',
  drafted: 'Drafted',
  pending_approval: 'Pending Approval',
}

export default function BoardColumn({ stage, leads, stageColor, onCardClick }) {
  return (
    <div className={styles.column}>
      <div className={styles.columnHeader} style={{ borderTopColor: stageColor }}>
        <span className={styles.columnTitle}>{stageLabels[stage] || stage}</span>
        <span className={styles.columnCount}>{leads.length}</span>
      </div>
      <div className={styles.columnBody}>
        {leads.map(lead => (
          <LeadCard key={lead.id || lead._id} lead={lead} onClick={onCardClick} />
        ))}
        {leads.length === 0 && (
          <div className={styles.emptyColumn}>No leads</div>
        )}
      </div>
    </div>
  )
}