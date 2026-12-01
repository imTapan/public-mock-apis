import { appointments } from '../../data/healthcare/appointments'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(appointments, getQuery(event), {
    searchFields: ['id', 'patientName', 'doctorName', 'department', 'type', 'status', 'reason'],
    defaultSortField: 'date',
    defaultSortOrder: 'desc'
  })
})
