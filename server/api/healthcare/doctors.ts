import { doctors } from '../../data/healthcare/doctors'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(doctors, getQuery(event), {
    searchFields: ['id', 'name', 'specialty', 'department', 'email', 'languages'],
    defaultSortField: 'name'
  })
})
