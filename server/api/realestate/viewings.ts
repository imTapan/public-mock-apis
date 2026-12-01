import { viewings } from '../../data/realestate/viewings'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(viewings, getQuery(event), {
    searchFields: ['id', 'propertyTitle', 'visitorName', 'agentName', 'status', 'mode'],
    defaultSortField: 'scheduledAt',
    defaultSortOrder: 'desc'
  })
})
