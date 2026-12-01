import { beneficiaries } from '../../data/banking/beneficiaries'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(beneficiaries, getQuery(event), {
    searchFields: ['id', 'customerName', 'name', 'bankName', 'relationship', 'status'],
    defaultSortField: 'addedAt',
    defaultSortOrder: 'desc'
  })
})
