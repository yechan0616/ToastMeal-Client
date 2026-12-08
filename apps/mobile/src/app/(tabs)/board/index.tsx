import { useRouter } from 'expo-router'

import { PostList, postMessages } from 'features/posts'
import { SchoolGate, profileMessages } from 'features/profile'
import { Button } from 'shared/ui/Button/button.index'
import { PageTitle } from 'shared/ui/PageTitle/page-title.index'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function BoardScreen() {
  const router = useRouter()
  const handleRegister = () => router.push('/choose-school')

  return (
    <SchoolGate
      reason={profileMessages.boardNeedsSchool}
      onRegister={handleRegister}
      frame={(content) => <Screen hasHeader={false}>{content}</Screen>}
    >
      {(school) => (
        <PostList
          schoolId={school.id}
          header={
            <PageTitle title={postMessages.title} subtitle={school.name}>
              <Button
                label={postMessages.write}
                variant='chip'
                onPress={() => router.push('/board/write')}
              />
            </PageTitle>
          }
          onOpen={(post) =>
            router.push({ pathname: '/board/[postId]', params: { postId: post.id } })
          }
        />
      )}
    </SchoolGate>
  )
}
