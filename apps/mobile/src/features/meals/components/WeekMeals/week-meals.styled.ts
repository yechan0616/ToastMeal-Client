import styled from '@emotion/native'

export const Meals = styled.View<{ $isWide: boolean }>(({ theme, $isWide }) => ({
  flexDirection: $isWide ? 'row' : 'column',
  alignItems: $isWide ? 'flex-start' : 'stretch',
  paddingTop: theme.space[2],
}))
