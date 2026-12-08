import styled from '@emotion/native'

import type { AppTheme } from '@meal/theme'

export type TextVariant = keyof AppTheme['font']['size']
export type TextTone = 'primary' | 'secondary' | 'tertiary' | 'inverse' | 'link' | 'danger'
export type TextWeight = keyof AppTheme['font']['family']

const toneColor = (theme: AppTheme, tone: TextTone) =>
  tone === 'danger' ? theme.color.status.danger : theme.color.text[tone]

type StyleProps = {
  $variant: TextVariant
  $tone: TextTone
  $weight: TextWeight
  $isCentered: boolean
}

export const Text = styled.Text<StyleProps>(({ theme, $variant, $tone, $weight, $isCentered }) => ({
  fontFamily: theme.font.family[$weight],
  fontSize: theme.font.size[$variant],
  lineHeight: theme.font.lineHeight[$variant],
  color: toneColor(theme, $tone),
  textAlign: $isCentered ? 'center' : 'auto',
}))
