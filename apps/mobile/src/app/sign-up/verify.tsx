import { useLocalSearchParams, useRouter } from 'expo-router'

import { EmailCodeForm } from 'features/auth'

export default function SignUpVerifyScreen() {
  const router = useRouter()
  const { nickname, email } = useLocalSearchParams<{ nickname: string; email: string }>()

  return (
    <EmailCodeForm
      email={email}
      purpose='sign-up'
      onVerified={(code) =>
        router.push({ pathname: '/sign-up/password', params: { nickname, email, code } })
      }
    />
  )
}
