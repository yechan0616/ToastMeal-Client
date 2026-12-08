import styled from '@emotion/native'

export const Form = styled.View(({ theme }) => ({
  gap: theme.space[3],
  paddingHorizontal: theme.space[5],
}))

export const HeaderButton = styled.Pressable(({ theme }) => ({
  minWidth: theme.size.touch,
  height: theme.size.touch,
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: theme.space[2],
}))
