import { Stack } from 'expo-router'

import { useStackOptions } from 'shared/lib/navigation'

export default function BoardLayout() {
  const options = useStackOptions()

  return (
    <Stack screenOptions={options}>
      <Stack.Screen name='index' options={{ headerShown: false }} />
      <Stack.Screen name='[postId]/index' />
      <Stack.Screen name='[postId]/edit' options={{ presentation: 'modal' }} />
      <Stack.Screen name='write' options={{ presentation: 'modal' }} />
    </Stack>
  )
}
