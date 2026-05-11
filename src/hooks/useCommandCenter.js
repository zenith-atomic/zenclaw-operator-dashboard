import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../api/client'

export function useCommandCenter() {
  return useQuery({
    queryKey: ['commandCenter'],
    queryFn: () => apiClient.get('/api/dashboard'),
    refetchInterval: 30000,
  })
}