import { useRouter } from 'expo-router'

import { HAS_EMAIL_CODES, SignUpForm, authMessages, useSendEmailCode } from 'features/auth'
import { errorMessage } from 'shared/lib/messages'
import { useToast } from 'shared/ui/Toast/toast.index'

export default function SignUpScreen() {
  const router = useRouter()
  const toast = useToast()
  const send = useSendEmailCode()

  return (
    <SignUpForm
      onNext={(profile) => {
        if (!HAS_EMAIL_CODES) {
          router.push({ pathname: '/sign-up/password', params: profile })
          return
        }
        send.mutate(
          { email: profile.email, purpose: 'sign-up' },
          {
            onSuccess: () => {
              toast.show(authMessages.emailCode.sent)
              router.push({ pathname: '/sign-up/verify', params: profile })
            },
            onError: (error) => toast.show(errorMessage(error, authMessages.problem)),
          },
        )
      }}
    />
  )
}
