import { darkColor, lightColor } from './tokens/color'
import { breakpoint, radius, shadow, size, space } from './tokens/layout'
import { font } from './tokens/typography'

export const lightTheme = {
  color: lightColor,
  font,
  space,
  radius,
  size,
  shadow,
  breakpoint,
}

export type AppTheme = typeof lightTheme

export const darkTheme: AppTheme = { ...lightTheme, color: darkColor }
