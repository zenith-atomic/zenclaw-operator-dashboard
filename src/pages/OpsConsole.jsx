import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { runsApi } from '../api/runs'
import { apiClient } from '../api/client'
import styles from './OpsConsole.module.css'

const STATUS_COLORS = {
  active: 'var(--color-success)',
  completed: 'var(--color-text-secondary)',
  failed: 'var(--color-danger)',
  waiting: 'var(--color-warning)',
}

export default function OpsConsole() {
  const queryClient = useQueryClient()

  const { data: runs = [], isLoading: runsLoading } = useQuery({
    queryKey: ['runs'],
    queryFn: runsApi.list,
    refetchInterval: 10000
  })

  const { data: queueStats } = useQuery({
    queryKey: ['queueStats'],
    queryFn: () => apiClient.get('/api/ops/queue'),
    refetchInterval: 15000
  })

  const cancelMutation = useMutation({
    mutationFn: (runId) => runsApi.cancel(runId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['runs'] })
  })

  const retryMutation = useMutation({
    mutationFn: (runId) => apiClient.post(`/api/runs/${runId}/retry`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['runs'] })
  })

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Ops Console</h1>

      {queueStats && (
        <div className={styles.queueRow}>
          <span className={styles.queueLabel}>Queue</span>
          <span className={styles.queueValue} data-health={queueStats.queueHealth}>
            {queueStats.queueHealth || 'unknown'}
          </span>
          <span className={styles.queueStat}>Waiting: {queueStats.waiting || 0}</span>
          <span className={styles.queueStat}>Active: {queueStats.active || 0}</span>
          <span className={styles.queueStat}>Completed: {queueStats.completed || 0}</span>
          <span className={styles.queueStat}>Failed: {queueStats.failed || 0}</span>
        </div>
      )}

      <div className={styles.tableWrap}>
        <div className={styles.tableHeader}>
          <span>Run ID</span>
          <span>Type</span>
          <span>Status</span>
          <span>Attempts</span>
          <span>Created</span>
          <span>Updated</span>
          <span>Actions</span>
        </div>

        {runsLoading ? (
          <div className={styles.loading}>Loading runs…</div>
        ) : runs.length === 0 ? (
          <div className={styles.empty}>No runs found</div>
        ) : (
          runs.map(run => (
            <div key={run.id || run._id} className={styles.tableRow}>
              <span className={styles.runId}>{run.id || run._id}</span>
              <span className={styles.runType}>{run.type || run.name || 'pipeline'}</span>
              <span
                className={styles.runStatus}
                style={{ color: STATUS_COLORS[run.status] || 'var(--color-text-secondary)' }}
              >
                {run.status}
              </span>
              <span className={styles.runAttempts}>
                {run.attempts ?? 0} / {run.maxAttempts ?? 3}
              </span>
              <span className={styles.runTime}>{formatTime(run.createdAt)}</span>
              <span className={styles.runTime}>{formatTime(run.updatedAt)}</span>
              <span className={styles.runActions}>
                {run.status === 'failed' && (
                  <button
                    className={styles.retryBtn}
                    onClick={() => retryMutation.mutate(run.id || run._id)}
                  >
                    ↻ Retry
                  </button>
                )}
                {(run.status === 'active' || run.status === 'waiting') && (
                  <button
                    className={styles.cancelBtn}
                    onClick={() => cancelMutation.mutate(run.id || run._id)}
                  >
                    Cancel
                  </button>
                )}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

function formatTime(ts) {
  if (!ts) return '—'
  return new Date(ts).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}