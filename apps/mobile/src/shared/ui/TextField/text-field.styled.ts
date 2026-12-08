import styled from '@emotion/native'

import type { AppTheme } from '@meal/theme'

export type FieldState = 'idle' | 'focused' | 'error'

const MULTILINE_ROWS = 8

const borderColor = (theme: AppTheme, state: FieldState) => {
  if (state === 'error') return theme.color.status.danger
  if (state === 'focused') return theme.color.border.focus
  return theme.color.border.input
}

export const Wrapper = styled.View(({ theme }) => ({
  alignSelf: 'stretch',
  gap: theme.space[1],
}))

export const Content = styled.View<{ $state: FieldState; $isMultiline: boolean }>(
  ({ theme, $state, $isMultiline }) => ({
    minHeight: $isMultiline ? theme.font.lineHeight.body1 * MULTILINE_ROWS : theme.size.input,
    flexDirection: 'row',
    alignItems: $isMultiline ? 'flex-start' : 'center',
    gap: theme.space[2],
    borderBottomWidth: theme.size.underline,
    borderBottomColor: borderColor(theme, $state),
    backgroundColor: theme.color.bg.base,
  }),
)

export const Input = styled.TextInput<{ $hasError: boolean; $isMultiline: boolean }>(
  ({ theme, $hasError, $isMultiline }) => ({
    flex: 1,
    alignSelf: 'stretch',
    paddingVertical: $isMultiline ? theme.space[3] : 0,
    fontFamily: theme.font.family.medium,
    fontSize: theme.font.size.body1,
    color: $hasError ? theme.color.status.danger : theme.color.text.primary,
    textAlignVertical: $isMultiline ? 'top' : 'center',
  }),
)
