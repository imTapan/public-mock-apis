import { customers } from '../../data/banking/customers'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(customers, getQuery(event), {
    searchFields: ['id', 'name', 'email', 'city', 'state', 'kycStatus', 'segment'],
    defaultSortField: 'name'
  })
})
