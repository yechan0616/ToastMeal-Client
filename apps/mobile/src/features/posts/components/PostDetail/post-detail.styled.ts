import styled from '@emotion/native'

export const Article = styled.View(({ theme }) => ({
  gap: theme.space[2],
  paddingHorizontal: theme.space[5],
  paddingBottom: theme.space[4],
}))

export const Body = styled.View(({ theme }) => ({
  paddingTop: theme.space[3],
}))

export const Divider = styled.View(({ theme }) => ({
  height: 0.5,
  marginHorizontal: theme.space[5],
  backgroundColor: theme.color.separator,
}))

export const MenuButton = styled.Pressable(({ theme }) => ({
  width: theme.size.touch,
  height: theme.size.touch,
  alignItems: 'center',
  justifyContent: 'center',
}))
