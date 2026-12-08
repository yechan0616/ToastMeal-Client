import styled from '@emotion/native'

export const Row = styled.View({
  flexDirection: 'row',
  alignItems: 'center',
})

export const Star = styled.Pressable(({ theme }) => ({
  width: theme.size.touch,
  height: theme.size.touch,
  alignItems: 'center',
  justifyContent: 'center',
}))
