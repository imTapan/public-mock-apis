import { shipments } from '../../data/ecommerce/shipments'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(shipments, getQuery(event), {
    searchFields: ['id', 'orderId', 'carrier', 'trackingNumber', 'service', 'status', 'destinationCity', 'destinationCountry'],
    defaultSortField: 'shippedAt',
    defaultSortOrder: 'desc'
  })
})
