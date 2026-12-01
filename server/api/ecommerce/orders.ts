import { orders } from '../../data/ecommerce/orders'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(orders, getQuery(event), {
    searchFields: ['id', 'customerName', 'customerEmail', 'status', 'paymentStatus', 'paymentMethod', 'couponCode', 'items'],
    defaultSortField: 'placedAt',
    defaultSortOrder: 'desc'
  })
})
