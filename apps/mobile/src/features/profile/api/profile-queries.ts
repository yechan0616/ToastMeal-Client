import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import type {
  ChangePasswordRequest,
  ChooseSchoolRequest,
  DeleteAccountRequest,
  UpdateMeRequest,
  User,
} from '@meal/api-types'

import { apiFetch } from 'shared/api/client'

import { profileKeys } from './keys'

export function useMe({ isEnabled = true }: { isEnabled?: boolean } = {}) {
  return useQuery({
    queryKey: profileKeys.me,
    queryFn: () => apiFetch<User>('/api/v1/me'),
    enabled: isEnabled,
  })
}

export function useSetMe() {
  const queryClient = useQueryClient()
  return (user: User) => queryClient.setQueryData(profileKeys.me, user)
}

export function useRename() {
  const setMe = useSetMe()
  return useMutation({
    mutationFn: (nickname: string) => {
      const body: UpdateMeRequest = { nickname }
      return apiFetch<User>('/api/v1/me', { method: 'PATCH', body })
    },
    onSuccess: setMe,
  })
}

export function useChooseSchool() {
  const setMe = useSetMe()
  return useMutation({
    mutationFn: (schoolId: string) => {
      const body: ChooseSchoolRequest = { schoolId }
      return apiFetch<User>('/api/v1/me/school', { method: 'PUT', body })
    },
    onSuccess: setMe,
  })
}

export function useChangePassword() {
  return useMutation({
    mutationFn: (body: ChangePasswordRequest) =>
      apiFetch<void>('/api/v1/me/password', { method: 'PUT', body }),
  })
}

export function useDeleteAccount() {
  return useMutation({
    mutationFn: (password: string) => {
      const body: DeleteAccountRequest = { password }
      return apiFetch<void>('/api/v1/me', { method: 'DELETE', body })
    },
  })
}
