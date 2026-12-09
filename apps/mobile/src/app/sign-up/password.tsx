import { useLocalSearchParams } from 'expo-router'

import { SignUpPasswordForm } from 'features/auth'
import { useSetMe } from 'features/profile'

export default function SignUpPasswordScreen() {
  const setMe = useSetMe()
  const { nickname, email, code } = useLocalSearchParams<{
    nickname: string
    email: string
    code: string
  }>()

  return (
    <SignUpPasswordForm
      profile={{ nickname, email }}
      code={code}
      onSignedIn={(session) => setMe(session.user)}
    />
  )
}
