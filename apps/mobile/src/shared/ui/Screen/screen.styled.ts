import styled from '@emotion/native'
import { SafeAreaView } from 'react-native-safe-area-context'

export const Wrapper = styled(SafeAreaView)(({ theme }) => ({
  flex: 1,
  backgroundColor: theme.color.bg.base,
}))

export const Scroll = styled.ScrollView({
  flex: 1,
})

export const Content = styled.View(({ theme }) => ({
  width: '100%',
  maxWidth: theme.size.contentMax,
  alignSelf: 'center',
  paddingBottom: theme.space[6],
}))
