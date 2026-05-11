import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { leadsApi } from '../api/leads'
import Badge from '../components/common/Badge'
import styles from './Leads.module.css'

const STAGES = ['sourced', 'enriched', 'qualified', 'drafted', 'pending_approval']
const TIERS = ['A', 'B', 'C']

export default function Leads() {
  const [search, setSearch] = useState('')
  const [stageFilter, setStageFilter] = useState('')
  const [tierFilter, setTierFilter] = useState('')

  const { data: leads = [], isLoading } = useQuery({
    queryKey: ['leads', search, stageFilter, tierFilter],
    queryFn: () => search
      ? leadsApi.search(search).then(r => r.data || r)
      : leadsApi.list().then(r => r.data || r),
  })

  const filtered = leads.filter(l => {
    if (stageFilter && l.stage !== stageFilter) return false
    if (tierFilter && l.tier !== tierFilter) return false
    return true
  })

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Leads</h1>
        <input
          className={styles.search}
          placeholder="Search leads…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className={styles.filters}>
        <span className={styles.filterLabel}>Stage:</span>
        {STAGES.map(s => (
          <button
            key={s}
            className={`${styles.filterChip} ${stageFilter === s ? styles.active : ''}`}
            onClick={() => setStageFilter(stageFilter === s ? '' : s)}
          >
            {s}
          </button>
        ))}
        <span className={styles.filterLabel} style={{marginLeft: '16px'}}>Tier:</span>
        {TIERS.map(t => (
          <button
            key={t}
            className={`${styles.filterChip} ${tierFilter === t ? styles.active : ''}`}
            onClick={() => setTierFilter(tierFilter === t ? '' : t)}
          >
            {t}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className={styles.loading}>Loading leads…</div>
      ) : (
        <div className={styles.table}>
          <div className={styles.tableHeader}>
            <span>Business</span>
            <span>Contact</span>
            <span>Stage</span>
            <span>Tier</span>
            <span>Score</span>
            <span>Source</span>
          </div>
          {filtered.map(lead => (
            <div key={lead.id || lead._id} className={styles.tableRow}>
              <span className={styles.businessName}>{lead.businessName || lead.business_name || '—'}</span>
              <span className={styles.contact}>{lead.contactName || lead.contact_name || '—'}</span>
              <span className={styles.stage}>{lead.stage || '—'}</span>
              <span><Badge tier={lead.tier} /></span>
              <span className={styles.score}>{lead.score ?? '—'}</span>
              <span className={styles.source}>{lead.source || lead.lead_source || '—'}</span>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className={styles.empty}>No leads match your filters</div>
          )}
        </div>
      )}
    </div>
  )
}