import { useRouter } from 'expo-router'

import { PasswordForm } from 'features/profile'

export default function PasswordScreen() {
  const router = useRouter()
  return <PasswordForm onDone={() => router.back()} />
}
