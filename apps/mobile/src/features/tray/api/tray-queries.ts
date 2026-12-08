import {
  skipToken,
  useIsMutating,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'

import type { TrayImage } from '@meal/api-types'

import { apiFetch } from 'shared/api/client'

import { trayKeys } from './keys'

// The server keeps no image, so the last one lives only in this cache.
const KEEP_FOR = 30 * 60_000

export function useTrayImage(mealId: string) {
  return useQuery<TrayImage>({
    queryKey: trayKeys.image(mealId),
    queryFn: skipToken,
    staleTime: Infinity,
    gcTime: KEEP_FOR,
  })
}

export function useIsGeneratingTrayImage(mealId: string) {
  return useIsMutating({ mutationKey: trayKeys.image(mealId) }) > 0
}

// Callbacks live on the hook, not on mutate(), so the result still lands after leaving the screen.
export function useGenerateTrayImage(mealId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: trayKeys.image(mealId),
    mutationFn: () =>
      apiFetch<TrayImage>(`/api/v1/me/meals/${mealId}/tray-image`, { method: 'POST' }),
    onSuccess: (image) => queryClient.setQueryData(trayKeys.image(mealId), image),
  })
}
