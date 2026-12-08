import styled from '@emotion/native'

export const Heading = styled.View(({ theme }) => ({
  gap: theme.space[1],
  paddingHorizontal: theme.space[5],
  paddingBottom: theme.space[4],
}))

export const Block = styled.View(({ theme }) => ({
  gap: theme.space[3],
  paddingHorizontal: theme.space[5],
  paddingVertical: theme.space[4],
}))

export const BlockHeader = styled.View({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
})
