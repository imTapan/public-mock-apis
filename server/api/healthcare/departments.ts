import { departments } from '../../data/healthcare/departments'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(departments, getQuery(event), {
    searchFields: ['id', 'name', 'headDoctorName', 'floor'],
    defaultSortField: 'name'
  })
})
