import { useTheme } from '@emotion/react'
import { QueryClientProvider } from '@tanstack/react-query'
import { SplashScreen, Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useEffect } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import { SessionProvider, useSession } from 'features/auth'
import { queryClient } from 'shared/api/query-client'
import { useAppFonts } from 'shared/lib/fonts'
import { ThemeProvider } from 'shared/theme/theme-provider'
import { ToastProvider } from 'shared/ui/Toast/toast.index'

void SplashScreen.preventAutoHideAsync()

function RootStack() {
  const theme = useTheme()
  const { session, isReady } = useSession()
  const hasFonts = useAppFonts()
  const isLoaded = isReady && hasFonts
  const isSignedIn = session !== null

  useEffect(() => {
    if (isLoaded) void SplashScreen.hideAsync()
  }, [isLoaded])

  if (!isLoaded) return null

  return (
    <Stack
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.color.bg.base } }}
    >
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name='sign-in' />
        <Stack.Screen name='sign-up/index' />
        <Stack.Screen name='sign-up/verify' />
        <Stack.Screen name='sign-up/password' />
        <Stack.Screen name='reset-password/index' />
        <Stack.Screen name='reset-password/verify' />
        <Stack.Screen name='reset-password/new' />
      </Stack.Protected>
      <Stack.Protected guard={isSignedIn}>
        <Stack.Screen name='(tabs)' />
        <Stack.Screen name='choose-school' options={{ presentation: 'modal' }} />
      </Stack.Protected>
    </Stack>
  )
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <SessionProvider>
            <ToastProvider>
              <StatusBar style='auto' />
              <RootStack />
            </ToastProvider>
          </SessionProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  )
}
