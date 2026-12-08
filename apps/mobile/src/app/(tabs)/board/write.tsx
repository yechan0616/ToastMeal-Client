import { useRouter } from 'expo-router'

import { WritePost } from 'features/posts'
import { SchoolGate, profileMessages } from 'features/profile'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function WritePostScreen() {
  const router = useRouter()

  return (
    <Screen>
      <SchoolGate
        reason={profileMessages.boardNeedsSchool}
        onRegister={() => router.push('/choose-school')}
      >
        {(school) => (
          <WritePost
            schoolId={school.id}
            onDone={(post) =>
              router.replace({ pathname: '/board/[postId]', params: { postId: post.id } })
            }
          />
        )}
      </SchoolGate>
    </Screen>
  )
}
