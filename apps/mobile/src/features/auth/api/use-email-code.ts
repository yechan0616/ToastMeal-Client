import { useMutation } from '@tanstack/react-query'

import type {
  ResetPasswordRequest,
  SendEmailCodeRequest,
  VerifyEmailCodeRequest,
} from '@meal/api-types'

import { apiFetch } from 'shared/api/client'

export function useSendEmailCode() {
  return useMutation({
    mutationFn: (body: SendEmailCodeRequest) =>
      apiFetch<void>('/api/v1/auth/email-codes', { method: 'POST', body }),
  })
}

export function useVerifyEmailCode() {
  return useMutation({
    mutationFn: (body: VerifyEmailCodeRequest) =>
      apiFetch<void>('/api/v1/auth/email-codes/verify', { method: 'POST', body }),
  })
}

export function useResetPassword() {
  return useMutation({
    mutationFn: (body: ResetPasswordRequest) =>
      apiFetch<void>('/api/v1/auth/password-reset', { method: 'POST', body }),
  })
}
