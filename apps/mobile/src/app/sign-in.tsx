import { SignInForm } from 'features/auth'
import { useSetMe } from 'features/profile'

export default function SignInScreen() {
  const setMe = useSetMe()
  return <SignInForm onSignedIn={(session) => setMe(session.user)} />
}
