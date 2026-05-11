import { useCommandCenter } from '../../hooks/useCommandCenter'
import BottleneckRow from './BottleneckRow'
import MetricsRow from './MetricsRow'
import AlertsRow from './AlertsRow'
import styles from './CommandCenter.module.css'

export default function CommandCenter() {
  const { data, isLoading } = useCommandCenter()

  if (isLoading) return null

  return (
    <div className={styles.cc}>
      <div className={styles.ccTitle}>Command Center</div>
      <BottleneckRow data={data} />
      <MetricsRow data={data} />
      <AlertsRow data={data} />
    </div>
  )
}