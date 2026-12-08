import { useLocalSearchParams, useRouter } from 'expo-router'

import { PostDetail } from 'features/posts'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function PostScreen() {
  const router = useRouter()
  const { postId } = useLocalSearchParams<{ postId: string }>()

  return (
    <Screen>
      <PostDetail
        postId={postId}
        onEdit={() => router.push({ pathname: '/board/[postId]/edit', params: { postId } })}
        onDeleted={() => router.back()}
      />
    </Screen>
  )
}
