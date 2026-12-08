import styled from '@emotion/native'

export const Wrapper = styled.View(({ theme }) => ({
  gap: theme.space[1],
  paddingHorizontal: theme.space[3],
  paddingBottom: theme.space[2],
  borderBottomWidth: 1,
  borderBottomColor: theme.color.separator,
}))

export const Header = styled.View({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
})

export const Arrow = styled.Pressable(({ theme }) => ({
  width: theme.size.touch,
  height: theme.size.touch,
  alignItems: 'center',
  justifyContent: 'center',
}))

export const Days = styled.View({
  flexDirection: 'row',
})

export const Day = styled.Pressable(({ theme }) => ({
  flex: 1,
  alignItems: 'center',
  gap: theme.space[1],
  paddingVertical: theme.space[1],
}))

export const Number = styled.View<{ $isSelected: boolean }>(({ theme, $isSelected }) => ({
  minWidth: theme.size.dateTile,
  minHeight: theme.size.dateTile,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: theme.radius.full,
  backgroundColor: $isSelected ? theme.color.action.primary : 'transparent',
}))
