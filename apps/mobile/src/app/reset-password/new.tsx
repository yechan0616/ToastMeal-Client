import { useLocalSearchParams, useRouter } from 'expo-router'

import { ResetPasswordForm } from 'features/auth'

export default function NewPasswordScreen() {
  const router = useRouter()
  const { email, code } = useLocalSearchParams<{ email: string; code: string }>()

  return <ResetPasswordForm email={email} code={code} onDone={() => router.dismissTo('/sign-in')} />
}
