import { customers } from '../../data/ecommerce/customers'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(customers, getQuery(event), {
    searchFields: ['firstName', 'lastName', 'email', 'loyaltyTier', 'status', 'city', 'country'],
    defaultSortField: 'lastName'
  })
})
