import styled from '@emotion/native'

import type { AppTheme } from '@meal/theme'

export type ButtonVariant = 'cta' | 'chip'

export const palette = (theme: AppTheme, variant: ButtonVariant, isDisabled: boolean) => {
  if (variant === 'chip') return { bg: theme.color.bg.subtle, fg: theme.color.text.primary }
  if (isDisabled) return { bg: theme.color.action.disabled, fg: theme.color.action.onDisabled }
  return { bg: theme.color.action.primary, fg: theme.color.action.onPrimary }
}

export const Button = styled.Pressable<{ $variant: ButtonVariant; $bg: string }>(
  ({ theme, $variant, $bg }) =>
    $variant === 'cta'
      ? {
          alignSelf: 'stretch',
          minHeight: theme.size.cta,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: theme.space[4],
          borderRadius: theme.radius.cta,
          backgroundColor: $bg,
        }
      : {
          alignSelf: 'flex-start',
          minHeight: theme.font.lineHeight.body2 + theme.space[3],
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: theme.space[3],
          borderRadius: theme.radius.chip,
          backgroundColor: $bg,
        },
)

export const Label = styled.Text<{ $variant: ButtonVariant; $fg: string }>(
  ({ theme, $variant, $fg }) => {
    const variant = $variant === 'cta' ? 'button' : 'body2'
    return {
      fontFamily: theme.font.family[$variant === 'cta' ? 'semibold' : 'medium'],
      fontSize: theme.font.size[variant],
      lineHeight: theme.font.lineHeight[variant],
      color: $fg,
    }
  },
)
