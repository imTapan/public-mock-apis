import { reviews } from '../../data/ecommerce/reviews'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(reviews, getQuery(event), {
    searchFields: ['productName', 'customerName', 'title', 'body', 'status'],
    defaultSortField: 'createdAt',
    defaultSortOrder: 'desc'
  })
})
