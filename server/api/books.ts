import { books } from '../data/books'
import { queryDataset } from '../utils/query-dataset'

export default defineEventHandler((event) => {
  return queryDataset(books, getQuery(event), {
    searchFields: [
      'title',
      'author',
      'isbn',
      'genre',
      'publisher',
      'language',
      'format',
      'tags',
      'description'
    ],
    defaultSortField: 'title'
  })
})
