import { useTheme } from '@emotion/react'
import { useState } from 'react'
import type { TextInput, TextInputProps } from 'react-native'

import { Text } from '../Text/text.index'

import * as S from './text-field.styled'

export type TextFieldRef = React.ComponentRef<typeof TextInput>

type TextFieldProps = TextInputProps & {
  ref?: React.Ref<TextFieldRef>
  label?: string
  trailing?: string
  hasError?: boolean
  isMultiline?: boolean
}

// Label above, underline below; the underline turns red with the text on error.
export function TextField({
  ref,
  label,
  trailing,
  hasError = false,
  isMultiline = false,
  onFocus,
  onBlur,
  ...props
}: TextFieldProps) {
  const theme = useTheme()
  const [isFocused, setIsFocused] = useState(false)
  const state: S.FieldState = hasError ? 'error' : isFocused ? 'focused' : 'idle'

  return (
    <S.Wrapper>
      {label ? (
        <Text variant='label' tone='secondary'>
          {label}
        </Text>
      ) : null}
      <S.Content $state={state} $isMultiline={isMultiline}>
        <S.Input
          ref={ref}
          $hasError={hasError}
          $isMultiline={isMultiline}
          multiline={isMultiline}
          placeholderTextColor={theme.color.text.tertiary}
          selectionColor={theme.color.border.focus}
          accessibilityLabel={label}
          onFocus={(event) => {
            setIsFocused(true)
            onFocus?.(event)
          }}
          onBlur={(event) => {
            setIsFocused(false)
            onBlur?.(event)
          }}
          {...props}
        />
        {trailing ? (
          <Text variant='body2' tone='secondary'>
            {trailing}
          </Text>
        ) : null}
      </S.Content>
    </S.Wrapper>
  )
}
