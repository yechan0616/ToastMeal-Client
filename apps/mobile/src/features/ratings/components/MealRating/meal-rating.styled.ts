import styled from '@emotion/native'

export const Block = styled.View(({ theme }) => ({
  gap: theme.space[2],
  paddingHorizontal: theme.space[5],
  paddingVertical: theme.space[4],
}))

export const Header = styled.View({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
})

export const Stars = styled.View(({ theme }) => ({
  marginHorizontal: -theme.space[2],
}))
