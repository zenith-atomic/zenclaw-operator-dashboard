import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { runsApi } from '../../api/runs'
import styles from './TopBar.module.css'

export default function TopBar({ onSearch }) {
  const [searchVal, setSearchVal] = useState('')
  const queryClient = useQueryClient()

  const runMutation = useMutation({
    mutationFn: () => runsApi.trigger(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['runs'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    }
  })

  const handleSearch = (e) => {
    setSearchVal(e.target.value)
    onSearch?.(e.target.value)
  }

  return (
    <div className={styles.topBar}>
      <div className={styles.left}>
        <button
          className={styles.runBtn}
          onClick={() => runMutation.mutate()}
          disabled={runMutation.isPending}
        >
          {runMutation.isPending ? '⏳ Running…' : '▶ Run pipeline / Refresh data'}
        </button>
      </div>
      <div className={styles.right}>
        <input
          className={styles.search}
          placeholder="Search leads…"
          value={searchVal}
          onChange={handleSearch}
        />
      </div>
    </div>
  )
}