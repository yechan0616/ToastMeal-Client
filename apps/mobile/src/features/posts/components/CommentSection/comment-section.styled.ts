import styled from '@emotion/native'

export const Section = styled.View(({ theme }) => ({
  gap: theme.space[4],
  paddingHorizontal: theme.space[5],
  paddingVertical: theme.space[4],
}))

export const Comment = styled.View(({ theme }) => ({
  gap: theme.space[1],
}))

export const CommentHeader = styled.View({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
})

export const Delete = styled.Pressable(({ theme }) => ({
  minHeight: theme.size.touch,
  justifyContent: 'center',
  paddingLeft: theme.space[3],
  marginVertical: -theme.space[3],
}))

export const Composer = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.space[2],
}))

export const Input = styled.View({
  flex: 1,
})
