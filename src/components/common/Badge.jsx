import styles from './Badge.module.css'

export default function Badge({ tier, score }) {
  if (tier) {
    return <span className={styles.badge} data-tier={tier}>{tier}</span>
  }
  if (score !== undefined) {
    const tier = scoreToTier(score)
    return <span className={styles.scoreBadge} data-tier={tier}>{score}</span>
  }
  return null
}

function scoreToTier(score) {
  if (score >= 80) return 'A'
  if (score >= 50) return 'B'
  return 'C'
}