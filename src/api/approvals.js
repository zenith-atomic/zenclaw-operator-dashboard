import { apiClient } from './client'

export const approvalsApi = {
  list: () => apiClient.get('/api/approvals'),
  get: (id) => apiClient.get(`/api/approvals/${id}`),
  approve: (id) => apiClient.post(`/api/approvals/${id}/approve`),
  reject: (id, reason) => apiClient.post(`/api/approvals/${id}/reject`, { reason }),
  requestRevision: (id, notes) => apiClient.post(`/api/approvals/${id}/revision`, { notes }),
}