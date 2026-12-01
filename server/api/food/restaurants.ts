import { restaurants } from '../../data/food/restaurants'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(restaurants, getQuery(event), {
    searchFields: ['id', 'name', 'cuisine', 'city', 'tags'],
    defaultSortField: 'rating',
    defaultSortOrder: 'desc'
  })
})
