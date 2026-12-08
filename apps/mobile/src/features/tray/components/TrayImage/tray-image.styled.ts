import styled from '@emotion/native'
import { Image } from 'expo-image'

export const Block = styled.View(({ theme }) => ({
  gap: theme.space[2],
  paddingHorizontal: theme.space[5],
  paddingVertical: theme.space[4],
}))

export const Frame = styled.View(({ theme }) => ({
  aspectRatio: 4 / 3,
  overflow: 'hidden',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space[3],
  padding: theme.space[4],
  borderRadius: theme.radius.media,
  backgroundColor: theme.color.bg.subtle,
}))

// The CTA stretches to its parent; this wrapper keeps it centered at label width.
export const Action = styled.View({
  alignSelf: 'center',
})

export const Picture = styled(Image)({
  width: '100%',
  height: '100%',
})
