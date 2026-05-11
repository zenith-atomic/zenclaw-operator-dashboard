import { apiClient } from './client'

export const leadsApi = {
  list: (params) => apiClient.get('/api/leads', { params }),
  get: (id) => apiClient.get(`/api/leads/${id}`),
  update: (id, data) => apiClient.patch(`/api/leads/${id}`, data),
  move: (id, stage) => apiClient.post(`/api/leads/${id}/move`, { stage }),
  search: (q) => apiClient.get('/api/leads/search', { params: { q } }),
  bulkUpdate: (ids, data) => apiClient.post('/api/leads/bulk', { ids, ...data }),
}