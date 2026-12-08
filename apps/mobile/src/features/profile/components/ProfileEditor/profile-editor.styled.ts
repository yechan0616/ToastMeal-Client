import styled from '@emotion/native'

export const Field = styled.View(({ theme }) => ({
  minHeight: theme.size.row,
  justifyContent: 'center',
}))

export const Input = styled.TextInput(({ theme }) => ({
  paddingVertical: theme.space[3],
  fontFamily: theme.font.family.medium,
  fontSize: theme.font.size.body1,
  color: theme.color.text.primary,
}))
