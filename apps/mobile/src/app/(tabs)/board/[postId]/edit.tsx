import { useLocalSearchParams, useRouter } from 'expo-router'

import { EditPost } from 'features/posts'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function EditPostScreen() {
  const router = useRouter()
  const { postId } = useLocalSearchParams<{ postId: string }>()

  return (
    <Screen>
      <EditPost postId={postId} onDone={() => router.back()} />
    </Screen>
  )
}
