import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import type { MealRatingStats, MyRating, RateMealRequest } from '@meal/api-types'

import { apiFetch } from 'shared/api/client'

import { ratingKeys } from './keys'

export function useMealStats(ids: string[]) {
  return useQuery({
    queryKey: ratingKeys.stats(ids),
    queryFn: () =>
      apiFetch<MealRatingStats[]>('/api/v1/public/meals/stats', { query: { ids: ids.join(',') } }),
    enabled: ids.length > 0,
  })
}

export function useMyRatings(ids: string[]) {
  return useQuery({
    queryKey: ratingKeys.mine(ids),
    queryFn: () =>
      apiFetch<MyRating[]>('/api/v1/me/meals/ratings', { query: { ids: ids.join(',') } }),
    enabled: ids.length > 0,
  })
}

type RateVariables = { mealId: string; score: number | null }

const save = async ({ mealId, score }: RateVariables) => {
  const path = `/api/v1/me/meals/${mealId}/rating`
  if (score === null) {
    await apiFetch<void>(path, { method: 'DELETE' })
    return
  }
  const body: RateMealRequest = { score }
  await apiFetch<MyRating>(path, { method: 'PUT', body })
}

// Optimistic: the stars change on tap and roll back if the server refuses.
export function useRateMeal(ids: string[]) {
  const queryClient = useQueryClient()
  const key = ratingKeys.mine(ids)
  return useMutation({
    mutationFn: save,
    onMutate: async ({ mealId, score }) => {
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<MyRating[]>(key)
      const others = (previous ?? []).filter((rating) => rating.mealId !== mealId)
      queryClient.setQueryData<MyRating[]>(
        key,
        score === null ? others : [...others, { mealId, score }],
      )
      return { previous }
    },
    onError: (_error, _variables, context) => queryClient.setQueryData(key, context?.previous),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ratingKeys.all }),
  })
}
