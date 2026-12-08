import { useTheme } from '@emotion/react'
import { ActivityIndicator } from 'react-native'

import * as S from './button.styled'

type ButtonProps = {
  label: string
  onPress: () => void
  variant?: S.ButtonVariant
  isDisabled?: boolean
  isLoading?: boolean
}

// cta: full-width bottom action; chip: small gray secondary action.
export function Button({
  label,
  onPress,
  variant = 'cta',
  isDisabled = false,
  isLoading = false,
}: ButtonProps) {
  const theme = useTheme()
  const isInactive = isDisabled || isLoading
  const colors = S.palette(theme, variant, isDisabled)
  return (
    <S.Button
      $variant={variant}
      $bg={colors.bg}
      onPress={onPress}
      disabled={isInactive}
      accessibilityRole='button'
      accessibilityState={{ disabled: isInactive, busy: isLoading }}
    >
      {isLoading ? (
        <ActivityIndicator color={colors.fg} />
      ) : (
        <S.Label $variant={variant} $fg={colors.fg}>
          {label}
        </S.Label>
      )}
    </S.Button>
  )
}
