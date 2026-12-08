import { keepPreviousData, useQuery } from '@tanstack/react-query'

import type { School } from '@meal/api-types'

import { apiFetch } from 'shared/api/client'

import { schoolKeys } from './keys'

export const QUERY_MIN = 2

export function useSchoolSearch(query: string) {
  return useQuery({
    queryKey: schoolKeys.search(query),
    queryFn: () => apiFetch<School[]>('/api/v1/public/schools', { query: { query } }),
    enabled: query.length >= QUERY_MIN,
    placeholderData: keepPreviousData,
  })
}
