import styled from '@emotion/native'

export const Layer = styled.View<{ $top: number }>(({ theme, $top }) => ({
  position: 'absolute',
  top: $top + theme.space[5],
  left: theme.space[5],
  right: theme.space[5],
  alignItems: 'center',
}))

export const Pill = styled.View(({ theme }) => ({
  paddingHorizontal: theme.space[4],
  paddingVertical: theme.space[3] + theme.space[0.5],
  borderRadius: theme.radius.full,
  backgroundColor: theme.color.bg.toast,
  shadowColor: theme.color.shadow,
  shadowOpacity: 1,
  shadowRadius: theme.shadow.toast.radius,
  shadowOffset: { width: 0, height: theme.shadow.toast.offsetY },
  elevation: theme.shadow.toast.elevation,
}))
