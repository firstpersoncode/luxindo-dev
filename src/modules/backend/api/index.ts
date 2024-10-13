import { count } from './count.api'
import { search } from './search.api'

export const ROUTES: { [x: string]: any } = {
  'search': {
    method: "GET",
    handler: search
  },
  'count': {
    method: "GET",
    handler: count
  },
}