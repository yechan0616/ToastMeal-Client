import { useLocalSearchParams } from 'expo-router'

import { SignUpPasswordForm } from 'features/auth'
import { useSetMe } from 'features/profile'

export default function SignUpPasswordScreen() {
  const setMe = useSetMe()
  const { nickname, email } = useLocalSearchParams<{ nickname: string; email: string }>()

  return (
    <SignUpPasswordForm
      profile={{ nickname, email }}
      onSignedIn={(session) => setMe(session.user)}
    />
  )
}
