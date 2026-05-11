import styles from './Drawer.module.css'

export default function DraftPreview({ lead }) {
  const draft = lead.draft || lead.currentDraft || {}

  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>Draft</div>
      {draft.subject || draft.body ? (
        <div className={styles.draftContent}>
          {draft.subject && (
            <div className={styles.draftField}>
              <span className={styles.fieldLabel}>Subject</span>
              <div className={styles.draftSubject}>{draft.subject}</div>
            </div>
          )}
          {draft.body && (
            <div className={styles.draftField}>
              <span className={styles.fieldLabel}>Body</span>
              <div className={styles.draftBody}>{draft.body}</div>
            </div>
          )}
        </div>
      ) : (
        <div className={styles.empty}>No draft generated yet</div>
      )}
    </div>
  )
}