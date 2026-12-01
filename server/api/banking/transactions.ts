import { transactions } from '../../data/banking/transactions'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(transactions, getQuery(event), {
    searchFields: ['id', 'accountId', 'customerName', 'type', 'category', 'description', 'status', 'channel'],
    defaultSortField: 'date',
    defaultSortOrder: 'desc'
  })
})
