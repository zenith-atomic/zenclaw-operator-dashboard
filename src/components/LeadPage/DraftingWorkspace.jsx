import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import InlineEdit from '../common/InlineEdit'
import { leadsApi } from '../../api/leads'
import styles from './LeadPage.module.css'

export default function DraftingWorkspace({ lead }) {
  const queryClient = useQueryClient()
  const [saving, setSaving] = useState(false)
  const draft = lead.draft || lead.currentDraft || {}

  const saveMutation = useMutation({
    mutationFn: (data) => leadsApi.update(lead.id || lead._id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads', lead.id || lead._id] })
      setSaving(false)
    }
  })

  const handleSave = (field, val) => {
    setSaving(true)
    saveMutation.mutate({ [field]: val })
  }

  return (
    <div className={styles.panel}>
      <h2 className={styles.panelTitle}>Drafting Workspace</h2>

      {draft.subject || draft.body ? (
        <div className={styles.draftArea}>
          <div className={styles.draftField}>
            <span className={styles.fieldLabel}>Subject</span>
            <InlineEdit
              value={draft.subject || ''}
              onSave={(v) => handleSave('draft.subject', v)}
              placeholder="Email subject…"
            />
          </div>
          <div className={styles.draftField}>
            <span className={styles.fieldLabel}>Body</span>
            <InlineEdit
              value={draft.body || ''}
              onSave={(v) => handleSave('draft.body', v)}
              placeholder="Email body…"
              multiline
            />
          </div>
        </div>
      ) : (
        <div className={styles.noDraft}>No draft generated yet</div>
      )}

      <div className={styles.overridesSection}>
        <h3 className={styles.subTitle}>Prompt Overrides</h3>
        <InlineEdit
          value={lead.promptOverrides ? JSON.stringify(lead.promptOverrides) : ''}
          onSave={(v) => {
            try { handleSave('promptOverrides', JSON.parse(v)) } catch {}
          }}
          placeholder="{}"
          multiline
        />
      </div>
    </div>
  )
}