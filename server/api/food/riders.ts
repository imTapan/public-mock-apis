import { riders } from '../../data/food/riders'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(riders, getQuery(event), {
    searchFields: ['id', 'name', 'city', 'vehicle', 'status'],
    defaultSortField: 'name'
  })
})
