import { patients } from '../../data/healthcare/patients'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(patients, getQuery(event), {
    searchFields: ['id', 'name', 'email', 'city', 'bloodGroup', 'insuranceProvider', 'status'],
    defaultSortField: 'name'
  })
})
