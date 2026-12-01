import { labReports } from '../../data/healthcare/lab-reports'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(labReports, getQuery(event), {
    searchFields: ['id', 'patientName', 'doctorName', 'testName', 'category', 'status', 'flag'],
    defaultSortField: 'orderedAt',
    defaultSortOrder: 'desc'
  })
})
