import { inquiries } from '../../data/realestate/inquiries'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(inquiries, getQuery(event), {
    searchFields: ['id', 'propertyTitle', 'name', 'email', 'message', 'status', 'agentName'],
    defaultSortField: 'createdAt',
    defaultSortOrder: 'desc'
  })
})
