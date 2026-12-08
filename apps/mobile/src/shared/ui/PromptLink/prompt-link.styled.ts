import styled from '@emotion/native'

export const Row = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space[2],
}))

export const Link = styled.Pressable({})

export const Action = styled.Text(({ theme }) => ({
  fontFamily: theme.font.family.medium,
  fontSize: theme.font.size.label,
  lineHeight: theme.font.lineHeight.label,
  color: theme.color.text.link,
  textDecorationLine: 'underline',
}))
