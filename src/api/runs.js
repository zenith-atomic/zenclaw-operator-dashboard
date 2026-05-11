import { apiClient } from './client'

export const runsApi = {
  trigger: (options) => apiClient.post('/api/runs', options || {}),
  status: (runId) => apiClient.get(`/api/runs/${runId}`),
  list: () => apiClient.get('/api/runs'),
  cancel: (runId) => apiClient.post(`/api/runs/${runId}/cancel`),
}