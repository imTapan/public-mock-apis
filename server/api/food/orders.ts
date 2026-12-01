import { orders } from '../../data/food/orders'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(orders, getQuery(event), {
    searchFields: ['id', 'customerName', 'restaurantName', 'riderName', 'status', 'paymentMethod', 'items'],
    defaultSortField: 'placedAt',
    defaultSortOrder: 'desc'
  })
})
