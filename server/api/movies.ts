import { movies } from '../data/movies'
import { queryDataset } from '../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(movies, getQuery(event), {
    searchFields: [
      'title',
      'genres',
      'director',
      'cast',
      'language',
      'mpaaRating',
      'status',
      'description'
    ],
    defaultSortField: 'title'
  })
})
