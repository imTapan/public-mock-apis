import { agents } from '../../data/realestate/agents'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(agents, getQuery(event), {
    searchFields: ['id', 'name', 'agency', 'specialization', 'email'],
    defaultSortField: 'name'
  })
})
