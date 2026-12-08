import styled from '@emotion/native'

export const Wrapper = styled.View(({ theme }) => ({
  gap: theme.space[6],
  paddingHorizontal: theme.space[5],
  paddingTop: theme.space[15],
  paddingBottom: theme.space[6],
}))

export const Title = styled.View(({ theme }) => ({
  gap: theme.space[3],
}))
