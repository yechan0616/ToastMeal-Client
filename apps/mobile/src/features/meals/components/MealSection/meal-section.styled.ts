import styled from '@emotion/native'

export const Section = styled.Pressable(({ theme }) => ({
  flex: 1,
  gap: theme.space[3],
  paddingHorizontal: theme.space[5],
  paddingVertical: theme.space[4],
}))

export const Header = styled.View({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
})

export const Title = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.space[1],
}))
