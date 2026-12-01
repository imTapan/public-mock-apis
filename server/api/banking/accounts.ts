import { accounts } from '../../data/banking/accounts'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(accounts, getQuery(event), {
    searchFields: ['id', 'customerName', 'type', 'status', 'branch', 'accountNumber'],
    defaultSortField: 'openedAt',
    defaultSortOrder: 'desc'
  })
})
