import BoardColumn from './BoardColumn'
import styles from './Board.module.css'

const STAGES = ['sourced', 'enriched', 'qualified', 'drafted', 'pending_approval']

const STAGE_COLORS = {
  sourced: 'var(--color-stage-sourced)',
  enriched: 'var(--color-stage-enriched)',
  qualified: 'var(--color-stage-qualified)',
  drafted: 'var(--color-stage-drafted)',
  pending_approval: 'var(--color-stage-pending)',
}

export default function Board({ leads = [], onCardClick }) {
  const byStage = {}
  for (const s of STAGES) byStage[s] = []
  for (const lead of leads) {
    const stage = lead.stage || 'sourced'
    if (!byStage[stage]) byStage[stage] = []
    byStage[stage].push(lead)
  }

  return (
    <div className={styles.board}>
      {STAGES.map(stage => (
        <BoardColumn
          key={stage}
          stage={stage}
          leads={byStage[stage] || []}
          stageColor={STAGE_COLORS[stage]}
          onCardClick={onCardClick}
        />
      ))}
    </div>
  )
}