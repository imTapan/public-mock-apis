import { reviews } from '../../data/food/reviews'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(reviews, getQuery(event), {
    searchFields: ['id', 'restaurantName', 'customerName', 'comment'],
    defaultSortField: 'createdAt',
    defaultSortOrder: 'desc'
  })
})
