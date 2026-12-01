import { coupons } from '../../data/ecommerce/coupons'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(coupons, getQuery(event), {
    searchFields: ['code', 'type', 'status'],
    defaultSortField: 'code'
  })
})
