import { useRouter } from 'expo-router'

import { useSignOut } from 'features/auth'
import { AccountActions, MySchool, ProfileEditor, profileMessages } from 'features/profile'
import { PageTitle } from 'shared/ui/PageTitle/page-title.index'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function MyScreen() {
  const router = useRouter()
  const signOut = useSignOut()

  return (
    <Screen hasHeader={false}>
      <PageTitle title={profileMessages.title} />
      <ProfileEditor />
      <MySchool onChange={() => router.push('/choose-school')} />
      <AccountActions
        onChangePassword={() => router.push('/my/password')}
        onSignOut={() => signOut.mutate()}
        isSigningOut={signOut.isPending}
        onDeleteAccount={() => router.push('/my/delete-account')}
      />
    </Screen>
  )
}
