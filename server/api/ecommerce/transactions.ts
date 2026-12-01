import { transactions } from '../../data/ecommerce/transactions'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(transactions, getQuery(event), {
    searchFields: [
      'merchant',
      'category',
      'type',
      'status',
      'refNumber',
      'paymentChannel',
      'location',
      'notes',
      'account.name',
      'account.type',
      'account.number'
    ],
    defaultSortField: 'date',
    defaultSortOrder: 'desc'
  })
})
