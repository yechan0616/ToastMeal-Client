import type { TextProps as NativeTextProps } from 'react-native'

import * as S from './text.styled'

type TextProps = NativeTextProps & {
  variant?: S.TextVariant
  tone?: S.TextTone
  weight?: S.TextWeight
  isCentered?: boolean
}

const DEFAULT_WEIGHT: Record<S.TextVariant, S.TextWeight> = {
  title1: 'semibold',
  title2: 'semibold',
  title3: 'semibold',
  title4: 'medium',
  body1: 'medium',
  body2: 'medium',
  label: 'medium',
  button: 'semibold',
  caption: 'medium',
}

export function Text({
  variant = 'body1',
  tone = 'primary',
  weight,
  isCentered = false,
  ...props
}: TextProps) {
  return (
    <S.Text
      $variant={variant}
      $tone={tone}
      $weight={weight ?? DEFAULT_WEIGHT[variant]}
      $isCentered={isCentered}
      {...props}
    />
  )
}
