import { useLocalSearchParams, useRouter } from 'expo-router'

import { EmailCodeForm } from 'features/auth'

export default function ResetPasswordVerifyScreen() {
  const router = useRouter()
  const { email } = useLocalSearchParams<{ email: string }>()

  return (
    <EmailCodeForm
      email={email}
      purpose='reset-password'
      onVerified={(code) =>
        router.push({ pathname: '/reset-password/new', params: { email, code } })
      }
    />
  )
}
