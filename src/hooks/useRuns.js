import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { runsApi } from '../api/runs'

export function useTriggerRun() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: runsApi.trigger,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['leads'] })
      qc.invalidateQueries({ queryKey: ['runs'] })
    }
  })
}

export function useRunStatus(runId) {
  return useQuery({
    queryKey: ['runs', runId],
    queryFn: () => runsApi.status(runId),
    enabled: !!runId,
    refetchInterval: 5000,
  })
}