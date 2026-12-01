import { employees } from '../data/employees'
import { queryDataset } from '../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(employees, getQuery(event), {
    searchFields: [
      'firstName',
      'lastName',
      'email',
      'department',
      'jobTitle',
      'status',
      'employmentType',
      'skills',
      'location.city',
      'location.state'
    ],
    defaultSortField: 'lastName'
  })
})
