import { useMutation } from '@tanstack/react-query'

import type { SignInRequest, SignUpRequest, UserSession } from '@meal/api-types'

import { apiFetch } from 'shared/api/client'

import { useSession } from '../components/SessionProvider/session-provider.index'

type Options = { onSignedIn: (session: UserSession) => void }

function useStartSession({ onSignedIn }: Options) {
  const { startSession } = useSession()
  return async (session: UserSession) => {
    onSignedIn(session)
    await startSession({ token: session.token, expiresAt: session.expiresAt })
  }
}

export function useSignIn(options: Options) {
  const start = useStartSession(options)
  return useMutation({
    mutationFn: (body: SignInRequest) =>
      apiFetch<UserSession>('/api/v1/auth/sign-in', { method: 'POST', body }),
    onSuccess: start,
  })
}

export function useSignUp(options: Options) {
  const start = useStartSession(options)
  return useMutation({
    mutationFn: (body: SignUpRequest) =>
      apiFetch<UserSession>('/api/v1/auth/sign-up', { method: 'POST', body }),
    onSuccess: start,
  })
}
