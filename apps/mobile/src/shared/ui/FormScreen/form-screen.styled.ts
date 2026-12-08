import styled from '@emotion/native'
import { SafeAreaView } from 'react-native-safe-area-context'

export const Wrapper = styled(SafeAreaView)(({ theme }) => ({
  flex: 1,
  backgroundColor: theme.color.bg.base,
}))

export const Keyboard = styled.KeyboardAvoidingView({
  flex: 1,
})

export const Scroll = styled.ScrollView({
  flex: 1,
})

export const Content = styled.View<{ $hasHeader: boolean }>(({ theme, $hasHeader }) => ({
  width: '100%',
  maxWidth: theme.size.readable,
  alignSelf: 'center',
  gap: theme.space[6],
  paddingHorizontal: theme.space[5],
  paddingTop: $hasHeader ? theme.space[6] : theme.space[15],
  paddingBottom: theme.space[6],
}))

export const Title = styled.View(({ theme }) => ({
  gap: theme.space[3],
}))

export const Bottom = styled.View(({ theme }) => ({
  width: '100%',
  maxWidth: theme.size.readable,
  alignSelf: 'center',
  gap: theme.space[5],
  paddingHorizontal: theme.space[5],
  paddingTop: theme.space[5],
  paddingBottom: theme.space[5],
}))
