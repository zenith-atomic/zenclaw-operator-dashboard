import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import TopBar from '../components/TopBar/TopBar'
import Board from '../components/Board/Board'
import CommandCenter from '../components/CommandCenter/CommandCenter'
import Drawer from '../components/Drawer/Drawer'
import { leadsApi } from '../api/leads'

export default function Dashboard() {
  const [selectedLead, setSelectedLead] = useState(null)
  const [search, setSearch] = useState('')

  const { data: leads = [], isLoading } = useQuery({
    queryKey: ['leads', search],
    queryFn: () => search
      ? leadsApi.search(search).then(r => r.data || r)
      : leadsApi.list().then(r => r.data || r),
  })

  return (
    <div>
      <TopBar onSearch={setSearch} />
      {isLoading ? (
        <div style={{padding: '20px', color: 'var(--color-text-secondary)'}}>Loading pipeline…</div>
      ) : (
        <Board leads={leads} onCardClick={setSelectedLead} />
      )}
      <CommandCenter />
      <Drawer lead={selectedLead} onClose={() => setSelectedLead(null)} />
    </div>
  )
}