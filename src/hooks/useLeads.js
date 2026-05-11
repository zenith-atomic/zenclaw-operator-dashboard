import { useQuery } from '@tanstack/react-query'
import { leadsApi } from '../api/leads'

export function useLeads(params) {
  return useQuery({
    queryKey: ['leads', params],
    queryFn: () => leadsApi.list(params),
  })
}