import { useTheme } from '@emotion/react'

// Plain white header with only a back button; screen titles live in the content.
export function useStackOptions() {
  const theme = useTheme()
  return {
    title: '',
    headerShadowVisible: false,
    headerTintColor: theme.color.text.primary,
    headerTitleStyle: {
      color: theme.color.text.primary,
      fontFamily: theme.font.family.semibold,
      fontSize: theme.font.size.title4,
    },
    headerStyle: { backgroundColor: theme.color.bg.base },
    headerBackButtonDisplayMode: 'minimal' as const,
    contentStyle: { backgroundColor: theme.color.bg.base },
  }
}
