import { useRouter } from 'expo-router'

import { SignUpForm } from 'features/auth'

export default function SignUpScreen() {
  const router = useRouter()
  return (
    <SignUpForm
      onSent={(profile) => router.push({ pathname: '/sign-up/verify', params: profile })}
    />
  )
}
