import { users } from '../../data/ecommerce/users'
import { queryDataset } from '../../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(users, getQuery(event), {
    searchFields: [
      'name',
      'firstName',
      'lastName',
      'email',
      'phone',
      'status',
      'role',
      'department',
      'plan',
      'device',
      'referralSource',
      'tags',
      'bio',
      'location.city',
      'location.country',
      'location.timezone'
    ],
    defaultSortField: 'name'
  })
})
