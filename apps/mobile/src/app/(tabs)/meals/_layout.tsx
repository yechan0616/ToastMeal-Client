import { Stack } from 'expo-router'

import { useStackOptions } from 'shared/lib/navigation'

export default function MealsLayout() {
  const options = useStackOptions()

  return (
    <Stack screenOptions={options}>
      <Stack.Screen name='index' options={{ headerShown: false }} />
      <Stack.Screen name='[mealId]' />
    </Stack>
  )
}
