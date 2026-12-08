import '@emotion/react'
import type { AppTheme } from '@meal/theme'

declare module '@emotion/react' {
  export interface Theme extends AppTheme {}
}
