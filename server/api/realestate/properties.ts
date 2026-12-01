import { properties } from '../../data/realestate/properties'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(properties, getQuery(event), {
    searchFields: ['id', 'title', 'type', 'listingType', 'city', 'state', 'address', 'status', 'agentName', 'amenities'],
    defaultSortField: 'listedAt',
    defaultSortOrder: 'desc'
  })
})
