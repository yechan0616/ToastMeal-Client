import { useMutation } from '@tanstack/react-query'

import { apiFetch } from 'shared/api/client'

export type EmailCodePurpose = 'sign-up' | 'reset-password'

type SendCodeRequest = { email: string; purpose: EmailCodePurpose }
type VerifyCodeRequest = SendCodeRequest & { code: string }
type ResetPasswordRequest = VerifyCodeRequest & { newPassword: string }

// Planned endpoints; they are only called when HAS_EMAIL_CODES is on.
export function useSendEmailCode() {
  return useMutation({
    mutationFn: (body: SendCodeRequest) =>
      apiFetch<void>('/api/v1/auth/email-codes', { method: 'POST', body }),
  })
}

export function useVerifyEmailCode() {
  return useMutation({
    mutationFn: (body: VerifyCodeRequest) =>
      apiFetch<void>('/api/v1/auth/email-codes/verify', { method: 'POST', body }),
  })
}

export function useResetPassword() {
  return useMutation({
    mutationFn: (body: ResetPasswordRequest) =>
      apiFetch<void>('/api/v1/auth/password-reset', { method: 'POST', body }),
  })
}
