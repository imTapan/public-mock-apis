import { loans } from '../../data/banking/loans'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(loans, getQuery(event), {
    searchFields: ['id', 'customerName', 'type', 'status'],
    defaultSortField: 'startDate',
    defaultSortOrder: 'desc'
  })
})
