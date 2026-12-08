import { useRouter } from 'expo-router'

import { ResetRequestForm } from 'features/auth'

export default function ResetPasswordScreen() {
  const router = useRouter()
  return (
    <ResetRequestForm
      onSent={(email) => router.push({ pathname: '/reset-password/verify', params: { email } })}
    />
  )
}
