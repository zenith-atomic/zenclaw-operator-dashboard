import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { approvalsApi } from '../api/approvals'
import Badge from '../components/common/Badge'
import styles from './ApprovalInbox.module.css'

export default function ApprovalInboxPage() {
  const queryClient = useQueryClient()
  const { data: approvals = [], isLoading } = useQuery({
    queryKey: ['approvals'],
    queryFn: approvalsApi.list
  })

  const approveMutation = useMutation({
    mutationFn: (id) => approvalsApi.approve(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['approvals'] })
  })

  const rejectMutation = useMutation({
    mutationFn: ({ id, reason }) => approvalsApi.reject(id, reason),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['approvals'] })
  })

  const sorted = [...approvals].sort((a, b) => {
    const urgency = (b.urgency ?? 0) - (a.urgency ?? 0)
    if (urgency !== 0) return urgency
    return (b.score ?? 0) - (a.score ?? 0)
  })

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Approval Inbox</h1>

      {isLoading ? (
        <div className={styles.loading}>Loading approvals…</div>
      ) : sorted.length === 0 ? (
        <div className={styles.empty}>No approvals pending</div>
      ) : (
        <div className={styles.cards}>
          {sorted.map(approval => (
            <ApprovalCard
              key={approval.id || approval._id}
              approval={approval}
              onApprove={() => approveMutation.mutate(approval.id || approval._id)}
              onReject={(reason) => rejectMutation.mutate({ id: approval.id || approval._id, reason })}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function ApprovalCard({ approval, onApprove, onReject }) {
  const [showReject, setShowReject] = useState(false)
  const [rejectReason, setRejectReason] = useState('')

  const draft = approval.draft || approval.currentDraft || {}
  const score = approval.score ?? '—'
  const leadName = approval.businessName || approval.lead?.businessName || 'Unnamed'
  const urgency = approval.urgency ?? 0

  return (
    <div className={styles.card} data-urgency={urgency >= 8 ? 'high' : urgency >= 5 ? 'medium' : 'low'}>
      <div className={styles.cardHeader}>
        <span className={styles.leadName}>{leadName}</span>
        <div className={styles.cardMeta}>
          <Badge score={score} />
          {urgency >= 8 && <span className={styles.urgentTag}>URGENT</span>}
        </div>
      </div>

      {draft.subject && (
        <div className={styles.draftSubject}>{draft.subject}</div>
      )}
      {draft.body && (
        <div className={styles.draftBody}>
          {draft.body.slice(0, 200)}{draft.body.length > 200 ? '…' : ''}
        </div>
      )}

      <div className={styles.cardActions}>
        <button className={styles.approveBtn} onClick={onApprove}>✓ Approve</button>
        {showReject ? (
          <div className={styles.rejectForm}>
            <input
              className={styles.rejectInput}
              placeholder="Rejection reason…"
              value={rejectReason}
              onChange={e => setRejectReason(e.target.value)}
            />
            <button
              className={styles.confirmRejectBtn}
              onClick={() => { onReject(rejectReason); setShowReject(false) }}
            >
              Confirm
            </button>
            <button className={styles.cancelBtn} onClick={() => setShowReject(false)}>Cancel</button>
          </div>
        ) : (
          <button className={styles.rejectBtn} onClick={() => setShowReject(true)}>✕ Reject</button>
        )}
      </div>
    </div>
  )
}