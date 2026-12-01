import { prescriptions } from '../../data/healthcare/prescriptions'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(prescriptions, getQuery(event), {
    searchFields: ['id', 'patientName', 'doctorName', 'diagnosis', 'medications', 'status'],
    defaultSortField: 'issuedAt',
    defaultSortOrder: 'desc'
  })
})
