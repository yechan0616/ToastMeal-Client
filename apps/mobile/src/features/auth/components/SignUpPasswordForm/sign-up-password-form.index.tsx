import { useRouter } from 'expo-router'

import type { UserSession } from '@meal/api-types'

import { errorMessage } from 'shared/lib/messages'
import { PromptLink } from 'shared/ui/PromptLink/prompt-link.index'
import { useToast } from 'shared/ui/Toast/toast.index'

import { useSignUp } from '../../api/use-sign-in'
import { authMessages } from '../../lib/messages'
import { PasswordPair } from '../ResetPasswordForm/reset-password-form.index'
import type { SignUpProfile } from '../SignUpForm/sign-up-form.index'

type SignUpPasswordFormProps = {
  profile: SignUpProfile
  code: string
  onSignedIn: (session: UserSession) => void
}

export function SignUpPasswordForm({ profile, code, onSignedIn }: SignUpPasswordFormProps) {
  const router = useRouter()
  const toast = useToast()
  const signUp = useSignUp({
    onSignedIn: (session) => {
      toast.show(authMessages.signUp.done)
      onSignedIn(session)
    },
  })

  return (
    <PasswordPair
      title={authMessages.password.title}
      submitLabel={authMessages.password.submit}
      isSaving={signUp.isPending}
      onSubmit={(password) =>
        signUp.mutate(
          { ...profile, code, password },
          { onError: (error) => toast.show(errorMessage(error, authMessages.problem)) },
        )
      }
      extra={
        <PromptLink
          prompt={authMessages.prompt.toSignIn}
          action={authMessages.prompt.signIn}
          onPress={() => router.dismissTo('/sign-in')}
        />
      }
    />
  )
}
