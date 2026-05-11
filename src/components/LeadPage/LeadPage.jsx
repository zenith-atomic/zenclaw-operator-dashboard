import { useQuery } from '@tanstack/react-query'
import { leadsApi } from '../../api/leads'
import IntelligencePanel from './IntelligencePanel'
import DraftingWorkspace from './DraftingWorkspace'
import styles from './LeadPage.module.css'

export default function LeadPage({ leadId }) {
  const { data: lead, isLoading } = useQuery({
    queryKey: ['leads', leadId],
    queryFn: () => leadsApi.get(leadId),
    enabled: !!leadId
  })

  if (isLoading) return <div className={styles.loading}>Loading lead…</div>
  if (!lead) return <div className={styles.loading}>Lead not found</div>

  return (
    <div className={styles.leadPage}>
      <div className={styles.topSection}>
        <IntelligencePanel lead={lead} />
      </div>
      <div className={styles.bottomSection}>
        <DraftingWorkspace lead={lead} />
      </div>
    </div>
  )
}