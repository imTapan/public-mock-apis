import { categories } from '../../data/ecommerce/categories'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(categories, getQuery(event), {
    searchFields: ['name', 'slug', 'subcategories'],
    defaultSortField: 'name'
  })
})
