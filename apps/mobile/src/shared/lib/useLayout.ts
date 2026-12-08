import { useTheme } from '@emotion/react'
import { useWindowDimensions } from 'react-native'

// Window width, not the device model: a foldable switches between narrow and wide at runtime.
export function useLayout() {
  const theme = useTheme()
  const { width } = useWindowDimensions()
  return { isWide: width >= theme.breakpoint.wide }
}
