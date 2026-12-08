import { useQuery } from '@tanstack/react-query'

import type { Meal } from '@meal/api-types'

import { apiFetch } from 'shared/api/client'
import type { MealWeek } from 'shared/lib/date'

import { mealKeys } from './keys'

// The server keeps its own NEIS cache, so a week rarely needs refetching.
const STALE_TIME = 10 * 60_000

export function useWeekMeals(schoolId: string, week: MealWeek) {
  return useQuery({
    queryKey: mealKeys.week(schoolId, week.start),
    queryFn: () =>
      apiFetch<Meal[]>(`/api/v1/public/schools/${schoolId}/meals`, {
        query: { from: week.start, to: week.end },
      }),
    staleTime: STALE_TIME,
  })
}
