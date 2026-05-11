import { useState, useEffect } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import LeadHeader from './LeadHeader'
import ContactInfo from './ContactInfo'
import EnrichmentSnapshot from './EnrichmentSnapshot'
import ScoreBreakdown from './ScoreBreakdown'
import PainSignals from './PainSignals'
import DraftPreview from './DraftPreview'
import PromptOverrides from './PromptOverrides'
import Notes from './Notes'
import ActivityTimeline from './ActivityTimeline'
import WarningDialog from '../common/WarningDialog'
import { leadsApi } from '../../api/leads'
import styles from './Drawer.module.css'

const STAGE_ORDER = ['sourced', 'enriched', 'qualified', 'drafted', 'pending_approval']

export default function Drawer({ lead, onClose }) {
  const queryClient = useQueryClient()
  const [warnConfig, setWarnConfig] = useState(null)

  const updateMutation = useMutation({
    mutationFn: (data) => leadsApi.update(lead.id || lead._id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['leads'] })
  })

  const moveMutation = useMutation({
    mutationFn: (stage) => leadsApi.move(lead.id || lead._id, stage),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] })
      onClose()
    }
  })

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  if (!lead) return null

  const currentIdx = STAGE_ORDER.indexOf(lead.stage)

  const handleMove = (targetStage) => {
    const targetIdx = STAGE_ORDER.indexOf(targetStage)
    if (targetIdx < currentIdx) {
      setWarnConfig({ targetStage })
    } else {
      moveMutation.mutate(targetStage)
    }
  }

  const confirmMove = () => {
    moveMutation.mutate(warnConfig.targetStage)
    setWarnConfig(null)
  }

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} />
      <div className={styles.drawer}>
        <div className={styles.drawerHeader}>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
          <button
            className={styles.expandBtn}
            onClick={() => { window.location.href = `/leads/${lead.id || lead._id}` }}
          >
            ↗ Expand full page
          </button>
        </div>

        <div className={styles.drawerBody}>
          <LeadHeader lead={lead} onUpdate={updateMutation.mutate} />
          <ContactInfo lead={lead} onUpdate={updateMutation.mutate} />
          <EnrichmentSnapshot lead={lead} />
          <ScoreBreakdown lead={lead} onUpdate={updateMutation.mutate} />
          <PainSignals lead={lead} onUpdate={updateMutation.mutate} />
          <DraftPreview lead={lead} />
          <PromptOverrides lead={lead} onUpdate={updateMutation.mutate} />
          <Notes lead={lead} onUpdate={updateMutation.mutate} />
          <ActivityTimeline lead={lead} />
        </div>

        <div className={styles.drawerFooter}>
          <button className={styles.stageBtn} onClick={() => handleMove('qualified')}>→ Qualified</button>
          <button className={styles.stageBtn} onClick={() => handleMove('drafted')}>→ Drafted</button>
          <button className={styles.stageBtn} onClick={() => handleMove('pending_approval')}>→ Pending Approval</button>
        </div>
      </div>

      {warnConfig && (
        <WarningDialog
          title="Move lead backward?"
          message={`Moving this lead from "${lead.stage}" to "${warnConfig.targetStage}" is a backward step. Are you sure?`}
          onConfirm={confirmMove}
          onCancel={() => setWarnConfig(null)}
        />
      )}
    </>
  )
}