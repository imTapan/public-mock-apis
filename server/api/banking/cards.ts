import { cards } from '../../data/banking/cards'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(cards, getQuery(event), {
    searchFields: ['id', 'customerName', 'type', 'network', 'status', 'last4'],
    defaultSortField: 'expiry'
  })
})
