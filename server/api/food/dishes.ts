import { dishes } from '../../data/food/dishes'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(dishes, getQuery(event), {
    searchFields: ['id', 'restaurantName', 'name', 'category', 'description'],
    defaultSortField: 'name'
  })
})
