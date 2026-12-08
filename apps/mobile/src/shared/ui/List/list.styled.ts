import styled from '@emotion/native'

export const Section = styled.View(({ theme }) => ({
  alignSelf: 'stretch',
  gap: theme.space[1],
  paddingHorizontal: theme.space[5],
  marginBottom: theme.space[6],
}))

export const Group = styled.View({
  alignSelf: 'stretch',
})

export const Separator = styled.View(({ theme }) => ({
  height: 1,
  backgroundColor: theme.color.separator,
}))

export const Row = styled.Pressable(({ theme }) => ({
  minHeight: theme.size.row,
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.space[3],
  paddingVertical: theme.space[3],
}))

export const Body = styled.View(({ theme }) => ({
  flex: 1,
  gap: theme.space[0.5],
}))
